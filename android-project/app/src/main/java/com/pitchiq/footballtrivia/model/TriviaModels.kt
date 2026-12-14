package com.pitchiq.footballtrivia.model

enum class DifficultyLevel(
    val tier: Int,
    val title: String,
    val difficultyLabel: String,
    val subtitle: String,
    val basePoints: Int
) {
    ROOKIE(
        tier = 1,
        title = "Rookie",
        difficultyLabel = "Easy",
        subtitle = "Famous clubs, World Cup icons & basics",
        basePoints = 100
    ),
    ACADEMY(
        tier = 2,
        title = "Academy",
        difficultyLabel = "Normal",
        subtitle = "Classic finals, golden boots & stadiums",
        basePoints = 150
    ),
    FIRST_TEAM(
        tier = 3,
        title = "First Team",
        difficultyLabel = "Intermediate",
        subtitle = "Tournament records & iconic milestones",
        basePoints = 200
    ),
    CONTINENTAL(
        tier = 4,
        title = "Continental",
        difficultyLabel = "Challenging",
        subtitle = "Champions League & South American lore",
        basePoints = 250
    ),
    LEGEND(
        tier = 5,
        title = "Legend",
        difficultyLabel = "Hard",
        subtitle = "Deep football history & rare match stats",
        basePoints = 350
    )
}

data class TriviaQuestion(
    val id: String,
    val level: DifficultyLevel,
    val category: String,
    val era: String,
    val prompt: String,
    val options: List<String>,
    val correctIndex: Int,
    val clue: String,
    val matchFact: String
)

data class LevelProgress(
    val bestScore: Int = 0,
    val bestCorrect: Int = 0,
    val stars: Int = 0
)

enum class GameScreen {
    HOME,
    PLAY,
    RESULT
}
