package com.pitchiq.footballtrivia.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.pitchiq.footballtrivia.data.ProgressStore
import com.pitchiq.footballtrivia.data.TriviaRepository
import com.pitchiq.footballtrivia.model.DifficultyLevel
import com.pitchiq.footballtrivia.model.GameScreen
import com.pitchiq.footballtrivia.model.LevelProgress
import com.pitchiq.footballtrivia.model.TriviaQuestion
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class TriviaUiState(
    val screen: GameScreen = GameScreen.HOME,
    val levelProgress: Map<DifficultyLevel, LevelProgress> = emptyMap(),
    val unlockAllEnabled: Boolean = false,
    val currentLevel: DifficultyLevel = DifficultyLevel.ROOKIE,
    val questions: List<TriviaQuestion> = emptyList(),
    val currentIndex: Int = 0,
    val selectedOptionIndex: Int? = null,
    val clueRevealed: Boolean = false,
    val eliminatedOptions: Set<Int> = emptySet(),
    val varChecksRemaining: Int = 2,
    val score: Int = 0,
    val correctCount: Int = 0,
    val streak: Int = 0,
    val bestStreakInRound: Int = 0
) {
    val currentQuestion: TriviaQuestion?
        get() = questions.getOrNull(currentIndex)

    val isAnswered: Boolean
        get() = selectedOptionIndex != null

    fun isLevelUnlocked(level: DifficultyLevel): Boolean {
        if (unlockAllEnabled || level == DifficultyLevel.ROOKIE) return true
        val previousTier = DifficultyLevel.entries.firstOrNull { it.tier == level.tier - 1 }
            ?: return true
        val prevProgress = levelProgress[previousTier] ?: LevelProgress()
        return prevProgress.bestCorrect >= TriviaRepository.PASS_THRESHOLD
    }
}

class TriviaViewModel(application: Application) : AndroidViewModel(application) {
    private val progressStore = ProgressStore(application)

    private val _uiState = MutableStateFlow(TriviaUiState())
    val uiState: StateFlow<TriviaUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            progressStore.progressFlow.collect { stored ->
                _uiState.update { state ->
                    state.copy(
                        levelProgress = stored.levelProgress,
                        unlockAllEnabled = stored.unlockAllEnabled
                    )
                }
            }
        }
    }

    fun startLevel(level: DifficultyLevel) {
        val levelQuestions = TriviaRepository.questionsForLevel(level)
        _uiState.update {
            it.copy(
                screen = GameScreen.PLAY,
                currentLevel = level,
                questions = levelQuestions,
                currentIndex = 0,
                selectedOptionIndex = null,
                clueRevealed = false,
                eliminatedOptions = emptySet(),
                varChecksRemaining = 2,
                score = 0,
                correctCount = 0,
                streak = 0,
                bestStreakInRound = 0
            )
        }
    }

    fun submitAnswer(optionIndex: Int) {
        val state = _uiState.value
        val question = state.currentQuestion ?: return
        if (state.isAnswered || optionIndex in state.eliminatedOptions) return

        val isCorrect = optionIndex == question.correctIndex
        val newStreak = if (isCorrect) state.streak + 1 else 0
        val cluePenalty = if (state.clueRevealed) 25 else 0
        val streakBonus = if (isCorrect && newStreak > 1) (newStreak - 1) * 25 else 0
        val earnedPoints = if (isCorrect) {
            (question.level.basePoints + streakBonus - cluePenalty).coerceAtLeast(50)
        } else {
            0
        }

        _uiState.update {
            it.copy(
                selectedOptionIndex = optionIndex,
                score = it.score + earnedPoints,
                correctCount = it.correctCount + if (isCorrect) 1 else 0,
                streak = newStreak,
                bestStreakInRound = maxOf(it.bestStreakInRound, newStreak)
            )
        }
    }

    fun revealClue() {
        val state = _uiState.value
        if (state.isAnswered || state.clueRevealed) return
        _uiState.update { it.copy(clueRevealed = true) }
    }

    fun useVarCheck() {
        val state = _uiState.value
        val question = state.currentQuestion ?: return
        if (state.isAnswered || state.varChecksRemaining <= 0 || state.eliminatedOptions.isNotEmpty()) return

        val wrongIndices = question.options.indices.filter { it != question.correctIndex }.shuffled()
        val toEliminate = wrongIndices.take(2).toSet()

        _uiState.update {
            it.copy(
                eliminatedOptions = toEliminate,
                varChecksRemaining = it.varChecksRemaining - 1
            )
        }
    }

    fun nextQuestion() {
        val state = _uiState.value
        if (state.currentIndex + 1 < state.questions.size) {
            _uiState.update {
                it.copy(
                    currentIndex = it.currentIndex + 1,
                    selectedOptionIndex = null,
                    clueRevealed = false,
                    eliminatedOptions = emptySet()
                )
            }
        } else {
            val stars = when {
                state.correctCount == state.questions.size -> 3
                state.correctCount >= 5 -> 2
                state.correctCount >= TriviaRepository.PASS_THRESHOLD -> 1
                else -> 0
            }
            viewModelScope.launch {
                progressStore.saveLevelResult(
                    level = state.currentLevel,
                    score = state.score,
                    correctCount = state.correctCount,
                    starsEarned = stars
                )
            }
            _uiState.update { it.copy(screen = GameScreen.RESULT) }
        }
    }

    fun navigateHome() {
        _uiState.update { it.copy(screen = GameScreen.HOME) }
    }

    fun toggleUnlockAll(enabled: Boolean) {
        viewModelScope.launch {
            progressStore.setUnlockAll(enabled)
        }
    }
}
