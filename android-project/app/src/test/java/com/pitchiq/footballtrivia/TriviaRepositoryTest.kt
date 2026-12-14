package com.pitchiq.footballtrivia

import com.pitchiq.footballtrivia.data.TriviaRepository
import com.pitchiq.footballtrivia.model.DifficultyLevel
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TriviaRepositoryTest {
    @Test
    fun allLevelsHaveSixQuestions() {
        DifficultyLevel.entries.forEach { level ->
            val questions = TriviaRepository.questionsForLevel(level)
            assertEquals("Expected 6 questions for ${level.name}", 6, questions.size)
        }
    }

    @Test
    fun allQuestionsHaveValidCorrectIndex() {
        TriviaRepository.allQuestions.forEach { question ->
            assertEquals(4, question.options.size)
            assertTrue(question.correctIndex in 0..3)
        }
    }
}
