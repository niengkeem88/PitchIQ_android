package com.pitchiq.footballtrivia.data

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.pitchiq.footballtrivia.model.DifficultyLevel
import com.pitchiq.footballtrivia.model.LevelProgress
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "pitchiq_progress")

data class StoredAppProgress(
    val levelProgress: Map<DifficultyLevel, LevelProgress> = emptyMap(),
    val unlockAllEnabled: Boolean = false
)

class ProgressStore(private val context: Context) {

    private val unlockAllKey = booleanPreferencesKey("unlock_all_levels")

    private fun bestScoreKey(level: DifficultyLevel) = intPreferencesKey("best_score_${level.name}")
    private fun bestCorrectKey(level: DifficultyLevel) = intPreferencesKey("best_correct_${level.name}")
    private fun starsKey(level: DifficultyLevel) = intPreferencesKey("stars_${level.name}")

    val progressFlow: Flow<StoredAppProgress> = context.dataStore.data.map { prefs ->
        val map = DifficultyLevel.entries.associateWith { level ->
            LevelProgress(
                bestScore = prefs[bestScoreKey(level)] ?: 0,
                bestCorrect = prefs[bestCorrectKey(level)] ?: 0,
                stars = prefs[starsKey(level)] ?: 0
            )
        }
        StoredAppProgress(
            levelProgress = map,
            unlockAllEnabled = prefs[unlockAllKey] ?: false
        )
    }

    suspend fun saveLevelResult(
        level: DifficultyLevel,
        score: Int,
        correctCount: Int,
        starsEarned: Int
    ) {
        context.dataStore.edit { prefs ->
            val currentScore = prefs[bestScoreKey(level)] ?: 0
            val currentCorrect = prefs[bestCorrectKey(level)] ?: 0
            val currentStars = prefs[starsKey(level)] ?: 0

            if (score > currentScore) prefs[bestScoreKey(level)] = score
            if (correctCount > currentCorrect) prefs[bestCorrectKey(level)] = correctCount
            if (starsEarned > currentStars) prefs[starsKey(level)] = starsEarned
        }
    }

    suspend fun setUnlockAll(enabled: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[unlockAllKey] = enabled
        }
    }

    suspend fun resetAll() {
        context.dataStore.edit { prefs ->
            prefs.clear()
        }
    }
}
