package com.pitchiq.footballtrivia.ui.screens

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.pitchiq.footballtrivia.data.TriviaRepository
import com.pitchiq.footballtrivia.model.DifficultyLevel
import com.pitchiq.footballtrivia.ui.TriviaUiState
import com.pitchiq.footballtrivia.ui.theme.PitchAmber
import com.pitchiq.footballtrivia.ui.theme.PitchBackground
import com.pitchiq.footballtrivia.ui.theme.PitchEmerald
import com.pitchiq.footballtrivia.ui.theme.PitchOutline
import com.pitchiq.footballtrivia.ui.theme.PitchSurface
import com.pitchiq.footballtrivia.ui.theme.PitchTextPrimary
import com.pitchiq.footballtrivia.ui.theme.PitchTextSecondary

@Composable
fun ResultScreen(
    uiState: TriviaUiState,
    onReplay: () -> Unit,
    onNextLevel: (DifficultyLevel) -> Unit,
    onHome: () -> Unit
) {
    BackHandler(onBack = onHome)

    val total = uiState.questions.size.coerceAtLeast(1)
    val stars = when {
        uiState.correctCount == total -> 3
        uiState.correctCount >= 5 -> 2
        uiState.correctCount >= TriviaRepository.PASS_THRESHOLD -> 1
        else -> 0
    }
    val passed = uiState.correctCount >= TriviaRepository.PASS_THRESHOLD
    val nextLevel = DifficultyLevel.entries.firstOrNull { it.tier == uiState.currentLevel.tier + 1 }

    Scaffold(
        containerColor = PitchBackground,
        contentWindowInsets = WindowInsets.safeDrawing
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentAlignment = Alignment.Center
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .widthIn(max = 560.dp)
                    .padding(24.dp),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
            Text(
                text = "Division ${uiState.currentLevel.tier} Complete",
                style = MaterialTheme.typography.labelLarge,
                color = PitchEmerald
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = uiState.currentLevel.title,
                style = MaterialTheme.typography.headlineLarge,
                fontWeight = FontWeight.Bold,
                color = PitchTextPrimary
            )
            Spacer(modifier = Modifier.height(16.dp))

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                repeat(3) { index ->
                    Icon(
                        imageVector = Icons.Rounded.Star,
                        contentDescription = null,
                        tint = if (index < stars) PitchAmber else PitchOutline,
                        modifier = Modifier.size(40.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(24.dp))

            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(containerColor = PitchSurface),
                border = BorderStroke(1.dp, PitchOutline),
                shape = RoundedCornerShape(16.dp)
            ) {
                Column(
                    modifier = Modifier.padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    StatRow("Final Score", "${uiState.score} pts")
                    StatRow("Accuracy", "${uiState.correctCount} / $total correct")
                    StatRow("Best Streak", "${uiState.bestStreakInRound}")
                    StatRow(
                        "Status",
                        if (passed) "Division Passed" else "Need ${TriviaRepository.PASS_THRESHOLD}/$total to advance"
                    )
                }
            }

            Spacer(modifier = Modifier.height(24.dp))

            if (passed && nextLevel != null) {
                Button(
                    onClick = { onNextLevel(nextLevel) },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = PitchEmerald,
                        contentColor = Color(0xFF052E1F)
                    ),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text("Advance to ${nextLevel.title}", fontWeight = FontWeight.Bold)
                }
                Spacer(modifier = Modifier.height(10.dp))
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                OutlinedButton(
                    onClick = onReplay,
                    modifier = Modifier
                        .weight(1f)
                        .height(50.dp),
                    border = BorderStroke(1.dp, PitchOutline),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text("Play Again", color = PitchTextPrimary)
                }

                OutlinedButton(
                    onClick = onHome,
                    modifier = Modifier
                        .weight(1f)
                        .height(50.dp),
                    border = BorderStroke(1.dp, PitchOutline),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text("Divisions", color = PitchTextPrimary)
                }
            }
        }
        }
    }
}

@Composable
private fun StatRow(label: String, value: String) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(text = label, style = MaterialTheme.typography.bodyMedium, color = PitchTextSecondary)
        Text(
            text = value,
            style = MaterialTheme.typography.bodyMedium,
            fontWeight = FontWeight.SemiBold,
            color = PitchTextPrimary
        )
    }
}
