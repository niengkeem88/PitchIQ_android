package com.pitchiq.footballtrivia.ui.screens

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedVisibility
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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Lightbulb
import androidx.compose.material.icons.rounded.Rule
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.pitchiq.footballtrivia.ui.TriviaUiState
import com.pitchiq.footballtrivia.ui.theme.PitchAmber
import com.pitchiq.footballtrivia.ui.theme.PitchBackground
import com.pitchiq.footballtrivia.ui.theme.PitchCrimson
import com.pitchiq.footballtrivia.ui.theme.PitchEmerald
import com.pitchiq.footballtrivia.ui.theme.PitchOutline
import com.pitchiq.footballtrivia.ui.theme.PitchSurface
import com.pitchiq.footballtrivia.ui.theme.PitchSurfaceElevated
import com.pitchiq.footballtrivia.ui.theme.PitchTextPrimary
import com.pitchiq.footballtrivia.ui.theme.PitchTextSecondary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun PlayScreen(
    uiState: TriviaUiState,
    onSelectOption: (Int) -> Unit,
    onRevealClue: () -> Unit,
    onUseVarCheck: () -> Unit,
    onNext: () -> Unit,
    onExit: () -> Unit
) {
    BackHandler(onBack = onExit)

    val question = uiState.currentQuestion ?: return
    val progress = (uiState.currentIndex + 1).toFloat() / uiState.questions.size.coerceAtLeast(1)

    Scaffold(
        containerColor = PitchBackground,
        contentWindowInsets = WindowInsets.safeDrawing,
        topBar = {
            TopAppBar(
                colors = TopAppBarDefaults.topAppBarColors(containerColor = PitchBackground),
                navigationIcon = {
                    IconButton(onClick = onExit) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                            contentDescription = "Back to Divisions",
                            tint = PitchTextPrimary
                        )
                    }
                },
                title = {
                    Text(
                        text = "${uiState.currentLevel.title} · ${uiState.currentIndex + 1}/${uiState.questions.size}",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = PitchTextPrimary
                    )
                },
                actions = {
                    Text(
                        text = "${uiState.score} pts",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.Bold,
                        color = PitchEmerald,
                        modifier = Modifier.padding(end = 16.dp)
                    )
                }
            )
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentAlignment = Alignment.TopCenter
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = 720.dp)
                    .verticalScroll(rememberScrollState())
                    .padding(horizontal = 20.dp, vertical = 12.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
            LinearProgressIndicator(
                progress = { progress },
                modifier = Modifier.fillMaxWidth(),
                color = PitchEmerald,
                trackColor = PitchOutline
            )

            Text(
                text = "${question.category} · ${question.era} · Streak ${uiState.streak}",
                style = MaterialTheme.typography.labelMedium,
                color = PitchTextSecondary
            )

            Text(
                text = question.prompt,
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                color = PitchTextPrimary
            )

            if (!uiState.isAnswered) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    OutlinedButton(
                        onClick = onRevealClue,
                        enabled = !uiState.clueRevealed,
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp),
                        border = BorderStroke(1.dp, PitchOutline)
                    ) {
                        Icon(Icons.Rounded.Lightbulb, contentDescription = null)
                        Spacer(modifier = Modifier.padding(4.dp))
                        Text(if (uiState.clueRevealed) "Clue Shown" else "Scout Clue")
                    }

                    OutlinedButton(
                        onClick = onUseVarCheck,
                        enabled = uiState.varChecksRemaining > 0 && uiState.eliminatedOptions.isEmpty(),
                        modifier = Modifier
                            .weight(1f)
                            .heightIn(min = 48.dp),
                        border = BorderStroke(1.dp, PitchOutline)
                    ) {
                        Icon(Icons.Rounded.Rule, contentDescription = null)
                        Spacer(modifier = Modifier.padding(4.dp))
                        Text("VAR 50/50 (${uiState.varChecksRemaining})")
                    }
                }
            }

            AnimatedVisibility(visible = uiState.clueRevealed) {
                Card(
                    colors = CardDefaults.cardColors(containerColor = PitchSurfaceElevated),
                    border = BorderStroke(1.dp, PitchAmber.copy(alpha = 0.5f)),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text(
                        text = "Scout Clue: ${question.clue}",
                        style = MaterialTheme.typography.bodyMedium,
                        color = PitchAmber,
                        modifier = Modifier.padding(14.dp)
                    )
                }
            }

            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                val labels = listOf("A", "B", "C", "D")
                question.options.forEachIndexed { index, option ->
                    val eliminated = index in uiState.eliminatedOptions
                    val isSelected = uiState.selectedOptionIndex == index
                    val isCorrectOption = index == question.correctIndex

                    val containerColor = when {
                        uiState.isAnswered && isCorrectOption -> PitchEmerald.copy(alpha = 0.16f)
                        uiState.isAnswered && isSelected && !isCorrectOption -> PitchCrimson.copy(alpha = 0.16f)
                        eliminated -> PitchSurface.copy(alpha = 0.35f)
                        else -> PitchSurface
                    }
                    val borderColor = when {
                        uiState.isAnswered && isCorrectOption -> PitchEmerald
                        uiState.isAnswered && isSelected && !isCorrectOption -> PitchCrimson
                        else -> PitchOutline
                    }

                    Card(
                        onClick = { onSelectOption(index) },
                        enabled = !uiState.isAnswered && !eliminated,
                        colors = CardDefaults.cardColors(
                            containerColor = containerColor,
                            disabledContainerColor = containerColor
                        ),
                        border = BorderStroke(1.dp, borderColor),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 56.dp)
                                .padding(horizontal = 16.dp, vertical = 12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "${labels[index]}. $option",
                                style = MaterialTheme.typography.bodyLarge,
                                fontWeight = FontWeight.Medium,
                                color = if (eliminated) PitchTextSecondary.copy(alpha = 0.45f) else PitchTextPrimary,
                                modifier = Modifier.weight(1f)
                            )
                            if (uiState.isAnswered && isCorrectOption) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = "Correct",
                                    tint = PitchEmerald
                                )
                            } else if (uiState.isAnswered && isSelected) {
                                Icon(
                                    imageVector = Icons.Rounded.Close,
                                    contentDescription = "Incorrect",
                                    tint = PitchCrimson
                                )
                            }
                        }
                    }
                }
            }

            AnimatedVisibility(visible = uiState.isAnswered) {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Card(
                        colors = CardDefaults.cardColors(containerColor = PitchSurfaceElevated),
                        border = BorderStroke(1.dp, PitchOutline),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Text(
                                text = if (uiState.selectedOptionIndex == question.correctIndex) {
                                    "Correct Answer"
                                } else {
                                    "Match Fact"
                                },
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.Bold,
                                color = if (uiState.selectedOptionIndex == question.correctIndex) {
                                    PitchEmerald
                                } else {
                                    PitchAmber
                                }
                            )
                            Text(
                                text = question.matchFact,
                                style = MaterialTheme.typography.bodyMedium,
                                color = PitchTextPrimary
                            )
                        }
                    }

                    Button(
                        onClick = onNext,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(52.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = PitchEmerald,
                            contentColor = Color(0xFF052E1F)
                        ),
                        shape = RoundedCornerShape(14.dp)
                    ) {
                        Text(
                            text = if (uiState.currentIndex + 1 < uiState.questions.size) {
                                "Next Puzzle"
                            } else {
                                "View Division Result"
                            },
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }
        }
    }
}
