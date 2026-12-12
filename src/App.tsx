import { useEffect, useState } from 'react';
import { ScreenId } from './data/gameData';
import { GameHeader } from './components/GameHeader';
import { GuideModal } from './components/GuideModal';
import { StartScreen } from './components/StartScreen';
import { Mission1Scene } from './components/Mission1Scene';
import { Mission2Causes } from './components/Mission2Causes';
import { Mission3Consequences } from './components/Mission3Consequences';
import { SummaryScreen } from './components/SummaryScreen';
import { soundFX } from './utils/sound';

interface PersistedGameState {
  currentScreen: ScreenId;
  foundSignIds: string[];
  sortedBehaviorIds: string[];
  mission2FirstTryCount: number;
  matchedPairIds: string[];
  mission3FirstTryCount: number;
  reflectionOptionId: string | null;
  reflectionNote: string;
  soundEnabled: boolean;
}

const STORAGE_KEY = 'water_explorers_river_mystery_v1';

const INITIAL_STATE: PersistedGameState = {
  currentScreen: 'start',
  foundSignIds: [],
  sortedBehaviorIds: [],
  mission2FirstTryCount: 0,
  matchedPairIds: [],
  mission3FirstTryCount: 0,
  reflectionOptionId: null,
  reflectionNote: '',
  soundEnabled: true,
};

function loadSavedState(): PersistedGameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedGameState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [gameState, setGameState] = useState<PersistedGameState>(() => loadSavedState());
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Sync sound engine & localStorage
  useEffect(() => {
    soundFX.enabled = gameState.soundEnabled;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [gameState]);

  const completedMissions = {
    mission1: gameState.foundSignIds.length >= 4,
    mission2: gameState.sortedBehaviorIds.length >= 7,
    mission3: gameState.matchedPairIds.length >= 4,
  };

  const hasSavedProgress =
    gameState.foundSignIds.length > 0 ||
    gameState.sortedBehaviorIds.length > 0 ||
    gameState.matchedPairIds.length > 0;

  const handleNavigate = (screen: ScreenId) => {
    soundFX.playDrop();
    setGameState((prev) => ({ ...prev, currentScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinue = () => {
    soundFX.playSuccess();
    let target: ScreenId = 'mission1';
    if (completedMissions.mission1 && !completedMissions.mission2) target = 'mission2';
    else if (completedMissions.mission2 && !completedMissions.mission3) target = 'mission3';
    else if (completedMissions.mission3) target = 'summary';
    handleNavigate(target);
  };

  const handleResetAll = (nextScreen: ScreenId = 'mission1') => {
    soundFX.playDrop();
    setGameState((prev) => ({
      ...INITIAL_STATE,
      soundEnabled: prev.soundEnabled,
      currentScreen: nextScreen,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 via-cyan-50/40 to-emerald-50/60">
      <GameHeader
        currentScreen={gameState.currentScreen}
        completedMissions={completedMissions}
        soundEnabled={gameState.soundEnabled}
        onToggleSound={() =>
          setGameState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onGoHome={() => handleNavigate('start')}
        onNavigate={handleNavigate}
        onOpenGuide={() => {
          soundFX.playDrop();
          setIsGuideOpen(true);
        }}
      />

      <main className="flex-1 flex flex-col">
        {gameState.currentScreen === 'start' && (
          <StartScreen
            hasSavedProgress={hasSavedProgress}
            onStart={() => handleNavigate('mission1')}
            onContinue={handleContinue}
            onResetAndStart={() => handleResetAll('mission1')}
            onOpenGuide={() => {
              soundFX.playDrop();
              setIsGuideOpen(true);
            }}
          />
        )}

        {gameState.currentScreen === 'mission1' && (
          <Mission1Scene
            foundIds={gameState.foundSignIds}
            onFoundChange={(ids) =>
              setGameState((prev) => ({ ...prev, foundSignIds: ids }))
            }
            onComplete={() => handleNavigate('mission2')}
            onBack={() => handleNavigate('start')}
          />
        )}

        {gameState.currentScreen === 'mission2' && (
          <Mission2Causes
            sortedIds={gameState.sortedBehaviorIds}
            firstTryCorrectCount={gameState.mission2FirstTryCount}
            onSortedChange={(sortedIds, firstTryCount) =>
              setGameState((prev) => ({
                ...prev,
                sortedBehaviorIds: sortedIds,
                mission2FirstTryCount: firstTryCount,
              }))
            }
            onComplete={() => handleNavigate('mission3')}
            onBack={() => handleNavigate('mission1')}
          />
        )}

        {gameState.currentScreen === 'mission3' && (
          <Mission3Consequences
            matchedIds={gameState.matchedPairIds}
            firstTryCount={gameState.mission3FirstTryCount}
            onMatchedChange={(matchedIds, firstTryCount) =>
              setGameState((prev) => ({
                ...prev,
                matchedPairIds: matchedIds,
                mission3FirstTryCount: firstTryCount,
              }))
            }
            onComplete={() => handleNavigate('summary')}
            onBack={() => handleNavigate('mission2')}
          />
        )}

        {gameState.currentScreen === 'summary' && (
          <SummaryScreen
            foundSignsCount={gameState.foundSignIds.length}
            pollutingCausesFoundCount={
              gameState.sortedBehaviorIds.filter((id) =>
                ['b1', 'b2', 'b3', 'b4'].includes(id)
              ).length
            }
            matchedPairsCount={gameState.matchedPairIds.length}
            savedReflectionOptionId={gameState.reflectionOptionId}
            savedReflectionNote={gameState.reflectionNote}
            onSaveReflection={(optionId, note) =>
              setGameState((prev) => ({
                ...prev,
                reflectionOptionId: optionId,
                reflectionNote: note,
              }))
            }
            onReplay={() => handleResetAll('start')}
            onBack={() => handleNavigate('mission3')}
          />
        )}
      </main>

      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}
