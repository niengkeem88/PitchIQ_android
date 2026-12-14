import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Split,
  Star,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_LEVELS,
  DifficultyId,
  DifficultyLevel,
  LevelProgress,
  PASS_THRESHOLD,
  getQuestionsForLevel,
} from '../data/triviaData';
import { soundFx } from '../utils/soundFx';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface TriviaGameStageProps {
  progressMap: Record<DifficultyId, LevelProgress>;
  unlockAll: boolean;
  onToggleUnlockAll: (next: boolean) => void;
  onSaveResult: (levelId: DifficultyId, score: number, correctCount: number, stars: number) => void;
  selectedLevelRequest?: DifficultyId | null;
  onConsumeLevelRequest?: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function TriviaGameStage({
  progressMap,
  unlockAll,
  onToggleUnlockAll,
  onSaveResult,
  selectedLevelRequest,
  onConsumeLevelRequest,
}: TriviaGameStageProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [activeLevel, setActiveLevel] = useState<DifficultyLevel>(DIFFICULTY_LEVELS[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [clueRevealed, setClueRevealed] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [varRemaining, setVarRemaining] = useState(2);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [heroError, setHeroError] = useState(false);

  const questions = useMemo(() => getQuestionsForLevel(activeLevel.id), [activeLevel.id]);
  const currentQuestion = questions[questionIndex];

  const isLevelUnlocked = (level: DifficultyLevel): boolean => {
    if (unlockAll || level.tier === 1) return true;
    const prev = DIFFICULTY_LEVELS.find((l) => l.tier === level.tier - 1);
    if (!prev) return true;
    return (progressMap[prev.id]?.bestCorrect ?? 0) >= PASS_THRESHOLD;
  };

  const startLevel = (level: DifficultyLevel) => {
    soundFx.playWhistle();
    setActiveLevel(level);
    setQuestionIndex(0);
    setSelectedOption(null);
    setClueRevealed(false);
    setEliminatedOptions([]);
    setVarRemaining(2);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setGameState('PLAYING');
  };

  useEffect(() => {
    if (selectedLevelRequest) {
      const target = DIFFICULTY_LEVELS.find((l) => l.id === selectedLevelRequest);
      if (target && isLevelUnlocked(target)) {
        startLevel(target);
      }
      onConsumeLevelRequest?.();
    }
  }, [selectedLevelRequest]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundFx.enabled = next;
    setSoundEnabled(next);
    if (next) soundFx.playTap();
  };

  const handleSelectOption = (idx: number) => {
    if (!currentQuestion || selectedOption !== null || eliminatedOptions.includes(idx)) return;

    const isCorrect = idx === currentQuestion.correctIndex;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const cluePenalty = clueRevealed ? 25 : 0;
    const streakBonus = isCorrect && nextStreak > 1 ? (nextStreak - 1) * 25 : 0;
    const earned = isCorrect
      ? Math.max(50, activeLevel.basePoints + streakBonus - cluePenalty)
      : 0;

    if (isCorrect) {
      soundFx.playCorrect();
    } else {
      soundFx.playIncorrect();
    }

    setSelectedOption(idx);
    setScore((prev) => prev + earned);
    setCorrectCount((prev) => prev + (isCorrect ? 1 : 0));
    setStreak(nextStreak);
    setBestStreak((prev) => Math.max(prev, nextStreak));
  };

  const handleRevealClue = () => {
    if (selectedOption !== null || clueRevealed) return;
    soundFx.playTap();
    setClueRevealed(true);
  };

  const handleUseVar = () => {
    if (!currentQuestion || selectedOption !== null || varRemaining <= 0 || eliminatedOptions.length > 0) {
      return;
    }
    soundFx.playTap();
    const wrongIndices = currentQuestion.options
      .map((_, i) => i)
      .filter((i) => i !== currentQuestion.correctIndex);
    const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5);
    setEliminatedOptions(shuffled.slice(0, 2));
    setVarRemaining((prev) => prev - 1);
  };

  const handleNextQuestion = () => {
    soundFx.playTap();
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setClueRevealed(false);
      setEliminatedOptions([]);
    } else {
      const stars =
        correctCount === questions.length
          ? 3
          : correctCount >= 5
            ? 2
            : correctCount >= PASS_THRESHOLD
              ? 1
              : 0;
      onSaveResult(activeLevel.id, score, correctCount, stars);
      setGameState('ROUND_SUMMARY');
    }
  };

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedOption === null) {
        const keyMap: Record<string, number> = {
          '1': 0,
          a: 0,
          A: 0,
          '2': 1,
          b: 1,
          B: 1,
          '3': 2,
          c: 2,
          C: 2,
          '4': 3,
          d: 3,
          D: 3,
        };
        if (e.key in keyMap) {
          handleSelectOption(keyMap[e.key]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const totalStars = Object.values(progressMap).reduce((sum, item) => sum + item.stars, 0);
  const maxStars = DIFFICULTY_LEVELS.length * 3;
  const nextLevel = DIFFICULTY_LEVELS.find((l) => l.tier === activeLevel.tier + 1) ?? null;

  return (
    <div className="bg-[#111B24] border border-slate-800 rounded-2xl overflow-hidden">
      {/* Matchday Header Strip */}
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800 bg-[#0D151D]">
        <div className="flex items-center gap-3 min-w-0">
          {gameState !== 'TITLE_MENU' ? (
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
              aria-label="Back to divisions"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : null}
          <div className="min-w-0">
            <p className="text-xs text-slate-400 truncate">
              {gameState === 'TITLE_MENU'
                ? `Android Preview · ${totalStars}/${maxStars} Stars`
                : `Division ${activeLevel.tier} · ${activeLevel.difficultyLabel}`}
            </p>
            <h2 className="font-display text-xl font-bold tracking-tight text-white truncate">
              {gameState === 'TITLE_MENU' ? 'Select Match Division' : activeLevel.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {gameState === 'PLAYING' ? (
            <span className="font-mono-tabular text-sm font-semibold text-emerald-400">
              {score} pts
            </span>
          ) : null}
          <button
            type="button"
            onClick={handleToggleSound}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400"
            aria-label={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* TITLE_MENU */}
      {gameState === 'TITLE_MENU' && (
        <div>
          <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-emerald-950">
            {!heroError ? (
              <img
                src="/src/assets/images/football_pitch_hero_1797255263952.jpg"
                alt="Floodlit stadium football pitch at twilight"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-emerald-950 via-[#0F241D] to-[#0B1218]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111B24] via-[#0B1218]/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs text-emerald-300 font-medium">
                30 Verified Football Facts · 5 Progressive Tiers
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Climb From Rookie to Legend
              </h3>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-3">
            {DIFFICULTY_LEVELS.map((level) => {
              const unlocked = isLevelUnlocked(level);
              const prog = progressMap[level.id] ?? { bestScore: 0, bestCorrect: 0, stars: 0 };

              return (
                <button
                  key={level.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => startLevel(level)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors min-h-[68px] flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                    unlocked
                      ? 'bg-[#16232E] border-slate-800 hover:border-emerald-500/60 hover:bg-[#192834] cursor-pointer'
                      : 'bg-[#101921] border-slate-800/60 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className={unlocked ? 'text-emerald-400 font-medium' : 'text-slate-500'}>
                        Division {level.tier}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{level.difficultyLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{level.basePoints} pts/puzzle</span>
                    </div>
                    <p className="text-base font-semibold text-white mt-0.5 truncate">
                      {level.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      {prog.bestScore > 0
                        ? `Best ${prog.bestCorrect}/6 · ${prog.bestScore} pts`
                        : level.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center gap-0.5" aria-label={`${prog.stars} of 3 stars`}>
                      {[0, 1, 2].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < prog.stars
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    {unlocked ? (
                      <Play className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Lock className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                </button>
              );
            })}

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-800/80">
              <div>
                <p className="text-sm font-medium text-white">Free Play Mode</p>
                <p className="text-xs text-slate-400">
                  Unlock all five difficulty divisions immediately
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={unlockAll}
                onClick={() => {
                  soundFx.playTap();
                  onToggleUnlockAll(!unlockAll);
                }}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  unlockAll ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    unlockAll ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PLAYING */}
      {gameState === 'PLAYING' && currentQuestion && (
        <div className="p-5 sm:p-6 space-y-5">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>
                {currentQuestion.category} · {currentQuestion.era}
              </span>
              <span className="font-mono-tabular">
                Puzzle {questionIndex + 1} of {questions.length} · Streak {streak}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-[width] duration-200"
                style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Prompt */}
          <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug text-balance">
            {currentQuestion.prompt}
          </h3>

          {/* Lifelines */}
          {selectedOption === null && (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleRevealClue}
                disabled={clueRevealed}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-slate-700 bg-[#16232E] text-sm font-medium text-slate-200 hover:border-amber-400/60 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{clueRevealed ? 'Clue Shown' : 'Scout Clue'}</span>
              </button>

              <button
                type="button"
                onClick={handleUseVar}
                disabled={varRemaining <= 0 || eliminatedOptions.length > 0}
                className="min-h-[48px] px-4 py-2 rounded-xl border border-slate-700 bg-[#16232E] text-sm font-medium text-slate-200 hover:border-emerald-400/60 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <Split className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-mono-tabular">VAR 50/50 ({varRemaining})</span>
              </button>
            </div>
          )}

          {/* Clue Callout */}
          {clueRevealed && (
            <div className="p-3.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-sm text-amber-200">
              Scout Clue: {currentQuestion.clue}
            </div>
          )}

          {/* Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((option, idx) => {
              const isEliminated = eliminatedOptions.includes(idx);
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;
              const answered = selectedOption !== null;

              let cardClasses =
                'bg-[#16232E] border-slate-800 text-slate-100 hover:border-slate-600 hover:bg-[#1A2A37]';
              if (isEliminated) {
                cardClasses =
                  'bg-[#101921] border-slate-800/50 text-slate-600 line-through cursor-not-allowed';
              } else if (answered && isCorrectOption) {
                cardClasses = 'bg-emerald-500/15 border-emerald-500 text-white';
              } else if (answered && isSelected && !isCorrectOption) {
                cardClasses = 'bg-red-500/15 border-red-500 text-white';
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={answered || isEliminated}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full min-h-[54px] px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${cardClasses}`}
                >
                  <span className="text-sm sm:text-base font-medium">
                    <span className="font-mono-tabular text-slate-400 mr-2.5">
                      {OPTION_LABELS[idx]}.
                    </span>
                    {option}
                  </span>

                  {answered && isCorrectOption ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Correct</span>
                    </span>
                  ) : null}

                  {answered && isSelected && !isCorrectOption ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-red-400 shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>Missed</span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Match Fact & Next CTA */}
          {selectedOption !== null && (
            <div className="space-y-3 pt-1">
              <div className="p-4 rounded-xl border border-slate-800 bg-[#16232E]">
                <p
                  className={`text-xs font-semibold mb-1 ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'text-emerald-400'
                      : 'text-amber-400'
                  }`}
                >
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Match Fact · Point Scored'
                    : 'Match Fact'}
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {currentQuestion.matchFact}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E1F] font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>
                  {questionIndex + 1 < questions.length
                    ? 'Next Puzzle'
                    : 'View Division Result'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ROUND_SUMMARY */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="p-6 sm:p-8 text-center space-y-6">
          <div>
            <p className="text-xs font-medium text-emerald-400">
              Division {activeLevel.tier} Complete · {activeLevel.difficultyLabel}
            </p>
            <h3 className="font-display text-3xl font-bold text-white mt-1">
              {activeLevel.title}
            </h3>
          </div>

          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2].map((idx) => {
              const earnedStars =
                correctCount === questions.length
                  ? 3
                  : correctCount >= 5
                    ? 2
                    : correctCount >= PASS_THRESHOLD
                      ? 1
                      : 0;
              return (
                <Star
                  key={idx}
                  className={`w-9 h-9 ${
                    idx < earnedStars
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-700'
                  }`}
                />
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#16232E] divide-y divide-slate-800 text-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-slate-400">Final Score</span>
              <span className="font-mono-tabular font-semibold text-white">{score} pts</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-slate-400">Accuracy</span>
              <span className="font-mono-tabular font-semibold text-white">
                {correctCount} / {questions.length} correct
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-slate-400">Best Streak</span>
              <span className="font-mono-tabular font-semibold text-white">{bestStreak}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-slate-400">Qualification</span>
              <span
                className={`font-semibold ${
                  correctCount >= PASS_THRESHOLD ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {correctCount >= PASS_THRESHOLD
                  ? 'Division Passed'
                  : `Score ${PASS_THRESHOLD}/${questions.length} to unlock next`}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            {correctCount >= PASS_THRESHOLD && nextLevel && (
              <button
                type="button"
                onClick={() => startLevel(nextLevel)}
                className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E1F] font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Advance to {nextLevel.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => startLevel(activeLevel)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-700 bg-[#16232E] hover:bg-slate-800 text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-700 bg-[#16232E] hover:bg-slate-800 text-sm font-medium text-white flex items-center justify-center transition-colors whitespace-nowrap"
              >
                <span>All Divisions</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
