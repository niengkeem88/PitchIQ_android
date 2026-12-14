package com.pitchiq.footballtrivia.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val PitchBackground = Color(0xFF0B1218)
val PitchSurface = Color(0xFF131E27)
val PitchSurfaceElevated = Color(0xFF1A2833)
val PitchEmerald = Color(0xFF10B981)
val PitchAmber = Color(0xFFF59E0B)
val PitchCrimson = Color(0xFFEF4444)
val PitchTextPrimary = Color(0xFFF8FAFC)
val PitchTextSecondary = Color(0xFF94A3B8)
val PitchOutline = Color(0xFF263544)

private val PitchDarkColorScheme = darkColorScheme(
    primary = PitchEmerald,
    onPrimary = Color(0xFF052E1F),
    secondary = PitchAmber,
    onSecondary = Color(0xFF2B1B00),
    background = PitchBackground,
    onBackground = PitchTextPrimary,
    surface = PitchSurface,
    onSurface = PitchTextPrimary,
    surfaceVariant = PitchSurfaceElevated,
    onSurfaceVariant = PitchTextSecondary,
    outline = PitchOutline,
    error = PitchCrimson,
    onError = Color.White
)

@Composable
fun PitchIQTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = PitchDarkColorScheme,
        content = content
    )
}
