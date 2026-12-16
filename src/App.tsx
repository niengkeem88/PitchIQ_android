import { useEffect, useState } from 'react';
import { Download, Lock, Play, Star } from 'lucide-react';
import {
  DIFFICULTY_LEVELS,
  DifficultyId,
  LevelProgress,
  PASS_THRESHOLD,
} from './data/triviaData';
import { downloadAndroidProjectZip } from './data/androidProjectFiles';
import { TriviaGameStage } from './components/TriviaGameStage';
import { KotlinExplorer } from './components/KotlinExplorer';
import { PlayConsoleChecklist } from './components/PlayConsoleChecklist';

type WorkspaceTab = 'play' | 'divisions' | 'kotlin' | 'console';

const STORAGE_KEY = 'pitchiq_progress_v1';

interface StoredState {
  progressMap: Record<DifficultyId, LevelProgress>;
  unlockAll: boolean;
}

const DEFAULT_PROGRESS: Record<DifficultyId, LevelProgress> = {
  ROOKIE: { bestScore: 0, bestCorrect: 0, stars: 0 },
  ACADEMY: { bestScore: 0, bestCorrect: 0, stars: 0 },
  FIRST_TEAM: { bestScore: 0, bestCorrect: 0, stars: 0 },
  CONTINENTAL: { bestScore: 0, bestCorrect: 0, stars: 0 },
  LEGEND: { bestScore: 0, bestCorrect: 0, stars: 0 },
};

function loadStoredState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { progressMap: DEFAULT_PROGRESS, unlockAll: false };
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      progressMap: { ...DEFAULT_PROGRESS, ...(parsed.progressMap ?? {}) },
      unlockAll: Boolean(parsed.unlockAll),
    };
  } catch {
    return { progressMap: DEFAULT_PROGRESS, unlockAll: false };
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('play');
  const [stored, setStored] = useState<StoredState>(() => loadStoredState());
  const [requestedLevel, setRequestedLevel] = useState<DifficultyId | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage quota errors
    }
  }, [stored]);

  const handleSaveResult = (
    levelId: DifficultyId,
    score: number,
    correctCount: number,
    stars: number
  ) => {
    setStored((prev) => {
      const existing = prev.progressMap[levelId] ?? { bestScore: 0, bestCorrect: 0, stars: 0 };
      return {
        ...prev,
        progressMap: {
          ...prev.progressMap,
          [levelId]: {
            bestScore: Math.max(existing.bestScore, score),
            bestCorrect: Math.max(existing.bestCorrect, correctCount),
            stars: Math.max(existing.stars, stars),
          },
        },
      };
    });
  };

  const totalScore = Object.values(stored.progressMap).reduce((sum, p) => sum + p.bestScore, 0);
  const totalStars = Object.values(stored.progressMap).reduce((sum, p) => sum + p.stars, 0);
  const maxStars = DIFFICULTY_LEVELS.length * 3;

  const isUnlocked = (tier: number) => {
    if (stored.unlockAll || tier === 1) return true;
    const prev = DIFFICULTY_LEVELS.find((l) => l.tier === tier - 1);
    if (!prev) return true;
    return (stored.progressMap[prev.id]?.bestCorrect ?? 0) >= PASS_THRESHOLD;
  };

  const launchDivision = (levelId: DifficultyId) => {
    setRequestedLevel(levelId);
    setActiveTab('play');
  };

  return (
    <div className="min-h-screen bg-[#0B1218] text-slate-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-800/90 bg-[#0B1218]/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('play')}
            className="font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            PitchIQ
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto">
            {(
              [
                { id: 'play', label: 'Play Game' },
                { id: 'divisions', label: 'Divisions' },
                { id: 'kotlin', label: 'Kotlin Source' },
                { id: 'console', label: 'Play Console' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                  activeTab === item.id
                    ? 'text-white border-emerald-400'
                    : 'text-slate-400 border-transparent hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <button
            type="button"
            onClick={() => void downloadAndroidProjectZip()}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#052E1F] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Kotlin</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'play' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Primary Playable Game Stage */}
            <div className="lg:col-span-7">
              <TriviaGameStage
                progressMap={stored.progressMap}
                unlockAll={stored.unlockAll}
                onToggleUnlockAll={(next) => setStored((prev) => ({ ...prev, unlockAll: next }))}
                onSaveResult={handleSaveResult}
                selectedLevelRequest={requestedLevel}
                onConsumeLevelRequest={() => setRequestedLevel(null)}
              />
            </div>

            {/* Right Column: Season Summary & Quick Play */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="p-5 rounded-2xl border border-slate-800 bg-[#111B24] space-y-4">
                <div>
                  <p className="text-xs text-slate-400">Football Trivia Puzzle</p>
                  <h1 className="font-display text-3xl font-bold text-white tracking-tight mt-0.5 text-balance">
                    Five Divisions From Easy to Hard
                  </h1>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Score at least {PASS_THRESHOLD} out of 6 in a division to unlock the next tier. Use Scout Clues and VAR 50/50 lifelines on tough match facts.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                  <div className="p-3.5 rounded-xl bg-[#16232E]">
                    <p className="text-xs text-slate-400">Season Stars</p>
                    <p className="font-mono-tabular text-2xl font-bold text-white mt-0.5">
                      {totalStars} / {maxStars}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#16232E]">
                    <p className="text-xs text-slate-400">Cumulative Best</p>
                    <p className="font-mono-tabular text-2xl font-bold text-emerald-400 mt-0.5">
                      {totalScore} pts
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-slate-800 bg-[#111B24] space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">Android Build Target</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('console')}
                    className="text-xs font-medium text-emerald-400 hover:underline whitespace-nowrap"
                  >
                    View Play Checklist
                  </button>
                </div>
                <div className="divide-y divide-slate-800 text-sm">
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-slate-400">Language & UI</span>
                    <span className="text-slate-200 font-medium">Kotlin 2.1 · Compose M3</span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-slate-400">Target / Min SDK</span>
                    <span className="font-mono-tabular text-slate-200">API 36 / API 24</span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between">
                    <span className="text-slate-400">Version Code</span>
                    <span className="font-mono-tabular text-slate-200">2 (1.1.0) · AAB</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'divisions' && (
          <div className="space-y-6">
            <div>
              <p className="text-xs text-emerald-400 font-medium">
                Progression Ladder · {totalStars} of {maxStars} Stars Earned
              </p>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
                All Five Difficulty Divisions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DIFFICULTY_LEVELS.map((level) => {
                const unlocked = isUnlocked(level.tier);
                const prog = stored.progressMap[level.id] ?? {
                  bestScore: 0,
                  bestCorrect: 0,
                  stars: 0,
                };
                return (
                  <div
                    key={level.id}
                    className="p-5 rounded-2xl border border-slate-800 bg-[#111B24] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>
                          Division {level.tier} · {level.difficultyLabel}
                        </span>
                        <span className="font-mono-tabular">{level.basePoints} pts/puzzle</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">{level.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{level.subtitle}</p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-tabular text-slate-400">
                          Best: {prog.bestCorrect}/6 · {prog.bestScore} pts
                        </span>
                        <div className="flex items-center gap-0.5">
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
                      </div>

                      <button
                        type="button"
                        disabled={!unlocked}
                        onClick={() => launchDivision(level.id)}
                        className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-[#052E1F] text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                      >
                        {unlocked ? (
                          <>
                            <Play className="w-4 h-4" />
                            <span>Play {level.title}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>Pass Division {level.tier - 1}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'kotlin' && <KotlinExplorer />}

        {activeTab === 'console' && <PlayConsoleChecklist />}
      </main>
    </div>
  );
}
