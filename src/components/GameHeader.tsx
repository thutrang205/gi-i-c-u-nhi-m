import React from 'react';
import { Home, Volume2, VolumeX, Star, HelpCircle, Compass } from 'lucide-react';
import { ScreenId } from '../data/gameData';

interface GameHeaderProps {
  currentScreen: ScreenId;
  completedMissions: {
    mission1: boolean;
    mission2: boolean;
    mission3: boolean;
  };
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenGuide: () => void;
}

const STEPS: { id: ScreenId; label: string; shortLabel: string; num: number }[] = [
  { id: 'mission1', label: 'NV 1: Dấu hiệu', shortLabel: 'NV 1', num: 1 },
  { id: 'mission2', label: 'NV 2: Nguyên nhân', shortLabel: 'NV 2', num: 2 },
  { id: 'mission3', label: 'NV 3: Hậu quả', shortLabel: 'NV 3', num: 3 },
  { id: 'summary', label: 'Tổng kết', shortLabel: 'Tổng kết', num: 4 },
];

export const GameHeader: React.FC<GameHeaderProps> = ({
  currentScreen,
  completedMissions,
  soundEnabled,
  onToggleSound,
  onGoHome,
  onNavigate,
  onOpenGuide,
}) => {
  const starCount =
    (completedMissions.mission1 ? 1 : 0) +
    (completedMissions.mission2 ? 1 : 0) +
    (completedMissions.mission3 ? 1 : 0);

  const canVisitStep = (id: ScreenId) => {
    if (id === 'mission1') return true;
    if (id === 'mission2') return completedMissions.mission1 || currentScreen === 'mission2';
    if (id === 'mission3') return completedMissions.mission2 || currentScreen === 'mission3';
    if (id === 'summary')
      return (
        (completedMissions.mission1 &&
          completedMissions.mission2 &&
          completedMissions.mission3) ||
        currentScreen === 'summary'
      );
    return false;
  };

  const isStepDone = (id: ScreenId) => {
    if (id === 'mission1') return completedMissions.mission1;
    if (id === 'mission2') return completedMissions.mission2;
    if (id === 'mission3') return completedMissions.mission3;
    if (id === 'summary')
      return (
        completedMissions.mission1 &&
        completedMissions.mission2 &&
        completedMissions.mission3
      );
    return false;
  };

  return (
    <header className="w-full z-30 bg-white/90 backdrop-blur-md border-b border-sky-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Zone 1: Brand Emblem */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl px-1.5 py-1 transition-transform hover:scale-[1.01] shrink-0"
        >
          <div className="w-10 h-10 rounded-xl wood-plaque flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6 text-amber-200" />
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-base sm:text-lg tracking-tight text-sky-900 whitespace-nowrap">
              WATER EXPLORERS
            </div>
            <div className="hidden sm:block text-[11px] font-semibold text-amber-700 whitespace-nowrap">
              Hành trình khám phá thế giới của nước
            </div>
          </div>
        </button>

        {/* Zone 2: Interactive Mission Progress Bar */}
        {currentScreen !== 'start' ? (
          <nav
            aria-label="Tiến trình nhiệm vụ"
            className="hidden md:flex items-center gap-1.5 bg-sky-50/90 border border-sky-200 rounded-2xl p-1"
          >
            {STEPS.map((step, index) => {
              const active = currentScreen === step.id;
              const done = isStepDone(step.id);
              const unlocked = canVisitStep(step.id);
              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && onNavigate(step.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      active
                        ? 'bg-sky-600 text-white shadow-sm'
                        : done
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : unlocked
                        ? 'text-sky-900 hover:bg-sky-100'
                        : 'text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-extrabold ${
                        active
                          ? 'bg-white text-sky-700'
                          : done
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {done && !active ? '✓' : step.num}
                    </span>
                    <span>{step.label}</span>
                  </button>
                  {index < STEPS.length - 1 && (
                    <span className="text-sky-300 font-bold select-none" aria-hidden="true">
                      ›
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        ) : (
          <div className="hidden md:flex items-center text-sm font-bold text-sky-800/80">
            Khoa học lớp 4 · Sự ô nhiễm và bảo vệ nguồn nước
          </div>
        )}

        {/* Zone 3: HUD Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Star Progress Counter */}
          <div
            className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-300 rounded-xl px-3 py-1.5 shadow-sm"
            title="Số nhiệm vụ đã hoàn thành"
          >
            <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span className="font-display font-extrabold text-base text-amber-900 tabular-nums">
              {starCount}/3
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Hướng dẫn cách chơi"
            title="Hướng dẫn cách chơi"
            className="w-10 h-10 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 border border-sky-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className="w-10 h-10 rounded-xl bg-sky-600 hover:bg-sky-700 text-white border border-sky-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {currentScreen !== 'start' && (
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Về màn hình chính"
              title="Về màn hình chính"
              className="w-10 h-10 rounded-xl bg-sky-600 hover:bg-sky-700 text-white border border-sky-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Home className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Compact Progress Strip */}
      {currentScreen !== 'start' && (
        <div className="md:hidden border-t border-sky-100 px-3 py-1.5 flex items-center justify-between gap-1 bg-sky-50/70">
          {STEPS.map((step) => {
            const active = currentScreen === step.id;
            const done = isStepDone(step.id);
            const unlocked = canVisitStep(step.id);
            return (
              <button
                key={step.id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && onNavigate(step.id)}
                className={`flex-1 py-1 px-2 rounded-lg text-xs font-bold text-center whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-sky-600 text-white'
                    : done
                    ? 'bg-emerald-100 text-emerald-800'
                    : unlocked
                    ? 'text-sky-900 bg-white'
                    : 'text-slate-400'
                }`}
              >
                {done && !active ? `✓ ${step.shortLabel}` : step.shortLabel}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
