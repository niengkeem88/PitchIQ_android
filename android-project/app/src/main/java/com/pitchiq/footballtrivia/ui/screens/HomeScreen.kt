package com.pitchiq.footballtrivia.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.pitchiq.footballtrivia.model.DifficultyLevel
import com.pitchiq.footballtrivia.model.LevelProgress
import com.pitchiq.footballtrivia.ui.TriviaUiState
import com.pitchiq.footballtrivia.ui.theme.PitchAmber
import com.pitchiq.footballtrivia.ui.theme.PitchBackground
import com.pitchiq.footballtrivia.ui.theme.PitchEmerald
import com.pitchiq.footballtrivia.ui.theme.PitchOutline
import com.pitchiq.footballtrivia.ui.theme.PitchSurface
import com.pitchiq.footballtrivia.ui.theme.PitchTextPrimary
import com.pitchiq.footballtrivia.ui.theme.PitchTextSecondary

@Composable
fun HomeScreen(
    uiState: TriviaUiState,
    onSelectLevel: (DifficultyLevel) -> Unit,
    onToggleUnlockAll: (Boolean) -> Unit
) {
    val totalStars = uiState.levelProgress.values.sumOf { it.stars }
    val maxStars = DifficultyLevel.entries.size * 3

    Scaffold(
        containerColor = PitchBackground,
        contentWindowInsets = WindowInsets.safeDrawing
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentAlignment = Alignment.TopCenter
        ) {
            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 720.dp),
                contentPadding = PaddingValues(horizontal = 20.dp, vertical = 24.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
            item {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = "PitchIQ Football Trivia",
                        style = MaterialTheme.typography.headlineMedium,
                        fontWeight = FontWeight.Bold,
                        color = PitchTextPrimary
                    )
                    Text(
                        text = "Five divisions from Rookie to Legend · $totalStars / $maxStars Stars",
                        style = MaterialTheme.typography.bodyMedium,
                        color = PitchTextSecondary
                    )
                }
                Spacer(modifier = Modifier.height(8.dp))
            }

            items(DifficultyLevel.entries) { level ->
                val unlocked = uiState.isLevelUnlocked(level)
                val progress = uiState.levelProgress[level] ?: LevelProgress()
                DivisionCard(
                    level = level,
                    progress = progress,
                    unlocked = unlocked,
                    onClick = { if (unlocked) onSelectLevel(level) }
                )
            }

            item {
                Spacer(modifier = Modifier.height(6.dp))
                Card(
                    colors = CardDefaults.cardColors(containerColor = PitchSurface),
                    border = BorderStroke(1.dp, PitchOutline),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "Free Play Mode",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.SemiBold,
                                color = PitchTextPrimary
                            )
                            Text(
                                text = "Unlock all five difficulty tiers immediately",
                                style = MaterialTheme.typography.bodySmall,
                                color = PitchTextSecondary
                            )
                        }
                        Switch(
                            checked = uiState.unlockAllEnabled,
                            onCheckedChange = onToggleUnlockAll
                        )
                    }
                }
            }
        }
        }
    }
}

@Composable
private fun DivisionCard(
    level: DifficultyLevel,
    progress: LevelProgress,
    unlocked: Boolean,
    onClick: () -> Unit
) {
    Card(
        onClick = onClick,
        enabled = unlocked,
        colors = CardDefaults.cardColors(
            containerColor = PitchSurface,
            disabledContainerColor = PitchSurface.copy(alpha = 0.55f)
        ),
        border = BorderStroke(1.dp, if (unlocked) PitchOutline else PitchOutline.copy(alpha = 0.5f)),
        shape = RoundedCornerShape(16.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = "Division ${level.tier} · ${level.difficultyLabel}",
                    style = MaterialTheme.typography.labelMedium,
                    color = if (unlocked) PitchEmerald else PitchTextSecondary
                )
                Text(
                    text = level.title,
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = if (unlocked) PitchTextPrimary else PitchTextSecondary
                )
                Text(
                    text = level.subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = PitchTextSecondary
                )
                if (progress.bestScore > 0) {
                    Text(
                        text = "Best: ${progress.bestCorrect}/6 · ${progress.bestScore} pts",
                        style = MaterialTheme.typography.labelSmall,
                        color = PitchTextSecondary
                    )
                }
            }

            Column(
                horizontalAlignment = Alignment.End,
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                    repeat(3) { idx ->
                        Icon(
                            imageVector = Icons.Rounded.Star,
                            contentDescription = null,
                            tint = if (idx < progress.stars) PitchAmber else PitchOutline,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }
                Icon(
                    imageVector = if (unlocked) Icons.Rounded.PlayArrow else Icons.Rounded.Lock,
                    contentDescription = if (unlocked) "Play ${level.title}" else "Locked",
                    tint = if (unlocked) PitchEmerald else PitchTextSecondary,
                    modifier = Modifier.size(28.dp)
                )
            }
        }
    }
}
