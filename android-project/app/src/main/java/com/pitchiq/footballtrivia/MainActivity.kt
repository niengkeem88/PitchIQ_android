package com.pitchiq.footballtrivia

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.pitchiq.footballtrivia.model.GameScreen
import com.pitchiq.footballtrivia.ui.TriviaViewModel
import com.pitchiq.footballtrivia.ui.screens.HomeScreen
import com.pitchiq.footballtrivia.ui.screens.PlayScreen
import com.pitchiq.footballtrivia.ui.screens.ResultScreen
import com.pitchiq.footballtrivia.ui.theme.PitchBackground
import com.pitchiq.footballtrivia.ui.theme.PitchIQTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            PitchIQTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = PitchBackground
                ) {
                    val viewModel: TriviaViewModel = viewModel()
                    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

                    when (uiState.screen) {
                        GameScreen.HOME -> HomeScreen(
                            uiState = uiState,
                            onSelectLevel = viewModel::startLevel,
                            onToggleUnlockAll = viewModel::toggleUnlockAll
                        )

                        GameScreen.PLAY -> PlayScreen(
                            uiState = uiState,
                            onSelectOption = viewModel::submitAnswer,
                            onRevealClue = viewModel::revealClue,
                            onUseVarCheck = viewModel::useVarCheck,
                            onNext = viewModel::nextQuestion,
                            onExit = viewModel::navigateHome
                        )

                        GameScreen.RESULT -> ResultScreen(
                            uiState = uiState,
                            onReplay = { viewModel.startLevel(uiState.currentLevel) },
                            onNextLevel = { next -> viewModel.startLevel(next) },
                            onHome = viewModel::navigateHome
                        )
                    }
                }
            }
        }
    }
}
