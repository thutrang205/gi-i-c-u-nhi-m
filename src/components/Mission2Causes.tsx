import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  GripVertical,
} from 'lucide-react';
import {
  BehaviorCardItem,
  BehaviorCategory,
  MISSION2_BEHAVIORS,
  MascotMood,
} from '../data/gameData';
import { GiotNuoc } from './GiotNuoc';
import { soundFX } from '../utils/sound';

interface Mission2CausesProps {
  sortedIds: string[];
  firstTryCorrectCount: number;
  onSortedChange: (sortedIds: string[], firstTryCorrectCount: number) => void;
  onComplete: () => void;
  onBack: () => void;
}

const SceneThumbnail: React.FC<{ sceneKey: BehaviorCardItem['sceneKey'] }> = ({ sceneKey }) => {
  switch (sceneKey) {
    case 'residential_trash':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 58 Q90 50 180 58 L180 100 L0 100 Z" fill="#38bdf8" />
          <path d="M0 44 L88 44 L70 64 L0 64 Z" fill="#65c449" />
          {/* Little House */}
          <rect x="14" y="22" width="38" height="28" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          <polygon points="10,24 33,6 56,24" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          {/* Person tossing bag */}
          <circle cx="72" cy="30" r="6" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.5" />
          <path d="M72 36 L72 50" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
          <path d="M72 40 L90 46" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          {/* Trash in river */}
          <path d="M98 62 Q108 52 118 62 L122 76 L94 76 Z" fill="#334155" />
          <rect x="132" y="68" width="22" height="10" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
        </svg>
      );
    case 'factory_untreated':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#cbd5e1" />
          <path d="M0 64 L180 64 L180 100 L0 100 Z" fill="#38bdf8" />
          {/* Factory */}
          <rect x="16" y="26" width="66" height="40" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          <rect x="26" y="10" width="12" height="18" fill="#64748b" />
          <rect x="46" y="12" width="12" height="16" fill="#64748b" />
          <circle cx="34" cy="6" r="6" fill="#e2e8f0" />
          {/* Discharge pipe & murky plume */}
          <rect x="78" y="48" width="24" height="11" rx="3" fill="#475569" />
          <path d="M100 54 Q118 65 130 85 L92 85 Q88 68 96 58 Z" fill="#785535" />
          <ellipse cx="122" cy="84" rx="40" ry="12" fill="#8b6b4a" fillOpacity="0.85" />
        </svg>
      );
    case 'farm_chemicals':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 44 L105 44 L92 100 L0 100 Z" fill="#84cc16" />
          <path d="M98 44 L180 44 L180 100 L86 100 Z" fill="#38bdf8" />
          {/* Crop rows */}
          <line x1="10" y1="60" x2="82" y2="60" stroke="#4d7c0f" strokeWidth="3" strokeDasharray="6 4" />
          <line x1="10" y1="76" x2="78" y2="76" stroke="#4d7c0f" strokeWidth="3" strokeDasharray="6 4" />
          {/* Chemical Sprayer / Bottle */}
          <rect x="42" y="25" width="18" height="24" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <path d="M60 34 Q82 32 95 45" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
          {/* Runoff arrows into river */}
          <path d="M76 58 Q94 60 112 72" stroke="#eab308" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="122" cy="76" r="8" fill="#fef08a" fillOpacity="0.8" />
        </svg>
      );
    case 'livestock_waste':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 54 L180 54 L180 100 L0 100 Z" fill="#38bdf8" />
          <path d="M0 38 L100 38 L85 68 L0 68 Z" fill="#67c446" />
          {/* Cute Barn */}
          <rect x="14" y="22" width="46" height="30" fill="#fca5a5" stroke="#991b1b" strokeWidth="2" />
          <polygon points="10,24 37,8 64,24" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          {/* Piggy silhouette */}
          <ellipse cx="72" cy="48" rx="10" ry="7" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
          {/* Drain directly to river */}
          <path d="M68 58 Q96 66 116 80" stroke="#7c5b3b" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="126" cy="82" rx="28" ry="10" fill="#7c5b3b" fillOpacity="0.75" />
        </svg>
      );
    case 'residential_bin':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 64 L180 64 L180 100 L0 100 Z" fill="#2dd4bf" />
          <path d="M0 36 L180 36 L180 66 L0 66 Z" fill="#67c446" />
          {/* Recycling Bins */}
          <rect x="34" y="24" width="22" height="28" rx="3" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
          <rect x="64" y="24" width="22" height="28" rx="3" fill="#eab308" stroke="#713f12" strokeWidth="2" />
          {/* Happy sparkles on clean river */}
          <circle cx="132" cy="82" r="4" fill="#ffffff" />
          <ellipse cx="135" cy="84" rx="10" ry="5" fill="#fb923c" />
        </svg>
      );
    case 'factory_treated':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 62 L180 62 L180 100 L0 100 Z" fill="#38bdf8" />
          <rect x="14" y="24" width="44" height="38" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          {/* Clean Filter Tanks */}
          <ellipse cx="82" cy="46" rx="18" ry="14" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
          <ellipse cx="82" cy="44" rx="12" ry="8" fill="#7dd3fc" />
          {/* Clean water pipe */}
          <rect x="98" y="48" width="22" height="8" fill="#0284c7" />
          <path d="M118 54 Q130 64 134 76" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M148 76 L151 82 L157 85 L151 88 L148 94 L145 88 L139 85 L145 82 Z" fill="#ffffff" />
        </svg>
      );
    case 'farm_compost':
      return (
        <svg viewBox="0 0 180 100" className="w-full h-24 rounded-xl bg-sky-100" aria-hidden="true">
          <rect width="180" height="100" fill="#bae6fd" />
          <path d="M0 64 L180 64 L180 100 L0 100 Z" fill="#2dd4bf" />
          <path d="M0 38 L180 38 L180 66 L0 66 Z" fill="#67c446" />
          {/* Compost Box */}
          <rect x="26" y="30" width="34" height="24" rx="4" fill="#a16207" stroke="#422006" strokeWidth="2" />
          {/* Green Trees along river */}
          <rect x="92" y="36" width="7" height="18" fill="#7c4a21" />
          <circle cx="95" cy="30" r="13" fill="#16a34a" />
          <rect x="128" y="36" width="7" height="18" fill="#7c4a21" />
          <circle cx="131" cy="30" r="13" fill="#22c55e" />
        </svg>
      );
  }
};

export const Mission2Causes: React.FC<Mission2CausesProps> = ({
  sortedIds,
  firstTryCorrectCount,
  onSortedChange,
  onComplete,
  onBack,
}) => {
  // Deterministic mixed order so polluting and safe cards are interleaved
  const orderedBehaviors = useMemo(() => {
    const order = ['b1', 'b5', 'b2', 'b6', 'b3', 'b7', 'b4'];
    return order
      .map((id) => MISSION2_BEHAVIORS.find((b) => b.id === id)!)
      .filter(Boolean);
  }, []);

  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverZone, setDragOverZone] = useState<BehaviorCategory | null>(null);
  const [attemptedWrongIds, setAttemptedWrongIds] = useState<string[]>([]);
  const [hintCardId, setHintCardId] = useState<string | null>(null);

  const [feedback, setFeedback] = useState<{
    title: string;
    message: string;
    isSuccess: boolean;
  }>({
    title: 'Phân loại các hành vi xung quanh dòng sông',
    message:
      'Cậu hãy kéo từng thẻ hành vi (hoặc chạm chọn thẻ rồi chạm vào khung) để tìm ra nguyên nhân gây ô nhiễm nguồn nước nhé!',
    isSuccess: true,
  });

  const isCompleted = sortedIds.length === orderedBehaviors.length;
  const [mascotMood, setMascotMood] = useState<MascotMood>(
    isCompleted ? 'celebrating' : 'curious'
  );

  const remainingCards = orderedBehaviors.filter((b) => !sortedIds.includes(b.id));
  const pollutingSorted = orderedBehaviors.filter(
    (b) => sortedIds.includes(b.id) && b.category === 'polluting'
  );
  const safeSorted = orderedBehaviors.filter(
    (b) => sortedIds.includes(b.id) && b.category === 'safe'
  );

  const classifyCard = (cardId: string, targetZone: BehaviorCategory) => {
    const card = orderedBehaviors.find((b) => b.id === cardId);
    if (!card || sortedIds.includes(card.id)) return;

    setHintCardId(null);
    setSelectedCardId(null);

    if (card.category === targetZone) {
      const updated = [...sortedIds, card.id];
      const earnedFirstTry = !attemptedWrongIds.includes(card.id);
      const nextFirstTry = earnedFirstTry ? firstTryCorrectCount + 1 : firstTryCorrectCount;
      onSortedChange(updated, nextFirstTry);

      if (updated.length === orderedBehaviors.length) {
        soundFX.playVictory();
        setMascotMood('celebrating');
      } else {
        soundFX.playSuccess();
        setMascotMood('happy');
      }

      setFeedback({
        title:
          card.category === 'polluting'
            ? `Đúng rồi! Đây là nguyên nhân gây ô nhiễm (${card.contextTitle})`
            : `Chính xác! Đây là hành vi an toàn (${card.contextTitle})`,
        message: card.feedbackCorrect,
        isSuccess: true,
      });
    } else {
      soundFX.playNudge();
      if (!attemptedWrongIds.includes(card.id)) {
        setAttemptedWrongIds((prev) => [...prev, card.id]);
      }
      setMascotMood('encouraging');
      setFeedback({
        title: `Chưa đúng rồi cậu ơi (${card.contextTitle})`,
        message: card.feedbackWrong,
        isSuccess: false,
      });
    }
  };

  const handleHint = () => {
    if (remainingCards.length === 0) return;
    const next = remainingCards[0];
    soundFX.playDrop();
    setHintCardId(next.id);
    setSelectedCardId(next.id);
    setMascotMood('encouraging');
    setFeedback({
      title: `Gợi ý cho thẻ "${next.contextTitle}"`,
      message:
        next.category === 'polluting'
          ? 'Cậu hãy nhìn xem chất thải hay hóa chất trong thẻ này có đi thẳng xuống dòng sông không nhé!'
          : 'Cậu nhìn xem trong bức tranh này rác thải hay nước thải đã được xử lý sạch chưa nhé!',
      isSuccess: true,
    });
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-emerald-200 rounded-2xl px-4 sm:px-6 py-3 shadow-sm">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            Nhiệm vụ 2 · Truy tìm nguyên nhân
          </p>
          <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
            Phân loại hành vi gây ô nhiễm và hành vi an toàn
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl px-4 py-1.5 font-display font-extrabold text-base sm:text-lg text-emerald-900 tabular-nums">
            Đã phân loại: {sortedIds.length}/{orderedBehaviors.length}
          </div>
          {!isCompleted && (
            <button
              type="button"
              onClick={handleHint}
              className="flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-300 font-bold text-sm px-3.5 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>Gợi ý</span>
            </button>
          )}
        </div>
      </div>

      {/* Giọt Nước Feedback Bar */}
      <div
        className={`rounded-3xl border-3 p-4 shadow-sm transition-colors ${
          feedback.isSuccess ? 'bg-white border-sky-300' : 'bg-amber-50 border-amber-300'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <GiotNuoc mood={mascotMood} size={78} />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              className={`font-display font-extrabold text-base sm:text-lg ${
                feedback.isSuccess ? 'text-sky-900' : 'text-amber-900'
              }`}
            >
              {feedback.title}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-slate-700 mt-0.5 leading-relaxed">
              “{feedback.message}”
            </p>
          </div>
        </div>
      </div>

      {/* Behavior Cards Tray (Remaining to sort) */}
      {remainingCards.length > 0 && (
        <div className="bg-sky-50/80 border-2 border-sky-200 rounded-3xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-sky-950">
              Thẻ hành vi cần kiểm tra ({remainingCards.length} thẻ còn lại)
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-sky-700">
              {selectedCardId
                ? 'Đang chọn thẻ — hãy chạm vào khung bên dưới để thả vào!'
                : 'Kéo thả thẻ hoặc chạm chọn thẻ để phân loại'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {remainingCards.map((card) => {
              const isSelected = selectedCardId === card.id;
              const isHinted = hintCardId === card.id;
              return (
                <div
                  key={card.id}
                  draggable
                  onDragStart={(e) => {
                    setDraggingId(card.id);
                    setSelectedCardId(card.id);
                    e.dataTransfer.setData('text/plain', card.id);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverZone(null);
                  }}
                  onClick={() => {
                    soundFX.playDrop();
                    setSelectedCardId(isSelected ? null : card.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCardId(isSelected ? null : card.id);
                    }
                  }}
                  className={`bg-white rounded-2xl p-3 border-3 text-left transition-all cursor-grab active:cursor-grabbing select-none flex flex-col gap-2 shadow-sm hover:shadow-md ${
                    isSelected
                      ? 'border-sky-500 ring-4 ring-sky-200 -translate-y-0.5'
                      : isHinted
                      ? 'border-amber-400 ring-4 ring-amber-200'
                      : 'border-slate-200 hover:border-sky-300'
                  } ${draggingId === card.id ? 'opacity-60 scale-95' : ''}`}
                >
                  <SceneThumbnail sceneKey={card.sceneKey} />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-extrabold text-sm text-sky-800">
                      {card.contextTitle}
                    </span>
                    <GripVertical className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800 leading-snug flex-1">
                    {card.description}
                  </p>

                  {/* Quick touch buttons when selected (friendly for tablets/phones) */}
                  {isSelected && (
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          classifyCard(card.id, 'polluting');
                        }}
                        className="py-1.5 px-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        Gây ô nhiễm
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          classifyCard(card.id, 'safe');
                        }}
                        className="py-1.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        An toàn
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Drop Zones: Polluting vs Safe */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Drop Zone 1: NGUYÊN NHÂN GÂY Ô NHIỄM */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverZone('polluting');
          }}
          onDragLeave={() => setDragOverZone(null)}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || draggingId;
            setDragOverZone(null);
            if (id) classifyCard(id, 'polluting');
          }}
          onClick={() => {
            if (selectedCardId) classifyCard(selectedCardId, 'polluting');
          }}
          className={`rounded-3xl border-4 border-dashed p-4 min-h-[210px] transition-all flex flex-col gap-3 ${
            dragOverZone === 'polluting'
              ? 'bg-rose-100/90 border-rose-500 scale-[1.01]'
              : selectedCardId
              ? 'bg-rose-50/90 border-rose-400 cursor-pointer hover:bg-rose-100/70'
              : 'bg-rose-50/60 border-rose-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-rose-950">
                  NGUYÊN NHÂN GÂY Ô NHIỄM
                </h3>
                <p className="text-xs font-semibold text-rose-700">
                  Các hành vi làm bẩn nguồn nước ({pollutingSorted.length}/4)
                </p>
              </div>
            </div>
          </div>

          {pollutingSorted.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center text-sm font-bold text-rose-700/70 py-6">
              Kéo thả hoặc chạm vào đây để xếp các hành vi gây ô nhiễm
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pollutingSorted.map((card) => (
                <div
                  key={card.id}
                  className="bg-white border-2 border-rose-300 rounded-2xl p-2.5 shadow-sm flex items-start gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-rose-800">{card.contextTitle}</div>
                    <div className="text-xs font-semibold text-slate-800 leading-snug">
                      {card.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drop Zone 2: HÀNH VI AN TOÀN */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverZone('safe');
          }}
          onDragLeave={() => setDragOverZone(null)}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain') || draggingId;
            setDragOverZone(null);
            if (id) classifyCard(id, 'safe');
          }}
          onClick={() => {
            if (selectedCardId) classifyCard(selectedCardId, 'safe');
          }}
          className={`rounded-3xl border-4 border-dashed p-4 min-h-[210px] transition-all flex flex-col gap-3 ${
            dragOverZone === 'safe'
              ? 'bg-emerald-100/90 border-emerald-500 scale-[1.01]'
              : selectedCardId
              ? 'bg-emerald-50/90 border-emerald-400 cursor-pointer hover:bg-emerald-100/70'
              : 'bg-emerald-50/60 border-emerald-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-emerald-950">
                  HÀNH VI AN TOÀN
                </h3>
                <p className="text-xs font-semibold text-emerald-700">
                  Các hành vi không gây ô nhiễm ({safeSorted.length}/3)
                </p>
              </div>
            </div>
          </div>

          {safeSorted.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center text-sm font-bold text-emerald-700/70 py-6">
              Kéo thả hoặc chạm vào đây để xếp các hành vi bảo vệ nguồn nước
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {safeSorted.map((card) => (
                <div
                  key={card.id}
                  className="bg-white border-2 border-emerald-300 rounded-2xl p-2.5 shadow-sm flex items-start gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-emerald-800">
                      {card.contextTitle}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 leading-snug">
                      {card.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-300 text-slate-700 font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Nhiệm vụ 1</span>
        </button>

        <button
          type="button"
          disabled={!isCompleted}
          onClick={onComplete}
          className={`px-7 py-3.5 rounded-full font-display font-extrabold text-base sm:text-lg flex items-center justify-center gap-2 transition-all ${
            isCompleted
              ? 'btn-game-orange text-white cursor-pointer'
              : 'bg-slate-200 text-slate-400 border-2 border-slate-300 cursor-not-allowed'
          }`}
        >
          <span>Tiếp tục Nhiệm vụ 3</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
