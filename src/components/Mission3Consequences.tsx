import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  GitMerge,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Factory,
  Sprout,
  Trash2,
} from 'lucide-react';
import { MISSION3_PAIRS, MascotMood } from '../data/gameData';
import { GiotNuoc } from './GiotNuoc';
import { soundFX } from '../utils/sound';

interface Mission3ConsequencesProps {
  matchedIds: string[];
  firstTryCount: number;
  onMatchedChange: (matchedIds: string[], firstTryCount: number) => void;
  onComplete: () => void;
  onBack: () => void;
}

interface LineCoords {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}

const PAIR_COLORS = ['#0284c7', '#059669', '#d97706', '#7c3aed'];

const CauseBadgeIcon: React.FC<{ icon: 'plastic' | 'domestic' | 'industrial' | 'agriculture' }> = ({
  icon,
}) => {
  switch (icon) {
    case 'plastic':
      return <Trash2 className="w-5 h-5" />;
    case 'domestic':
      return <Droplets className="w-5 h-5" />;
    case 'industrial':
      return <Factory className="w-5 h-5" />;
    case 'agriculture':
      return <Sprout className="w-5 h-5" />;
  }
};

export const Mission3Consequences: React.FC<Mission3ConsequencesProps> = ({
  matchedIds,
  firstTryCount,
  onMatchedChange,
  onComplete,
  onBack,
}) => {
  // Shuffled effect order so pairs are never trivially side-by-side
  const shuffledEffects = useMemo(() => {
    const order = ['p3', 'p1', 'p4', 'p2'];
    return order.map((id) => MISSION3_PAIRS.find((p) => p.id === id)!).filter(Boolean);
  }, []);

  const [selectedCauseId, setSelectedCauseId] = useState<string | null>(null);
  const [wrongEffectId, setWrongEffectId] = useState<string | null>(null);
  const [attemptedWrongIds, setAttemptedWrongIds] = useState<string[]>([]);
  const [hintPairId, setHintPairId] = useState<string | null>(null);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const causeDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const effectDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [lines, setLines] = useState<LineCoords[]>([]);

  const isCompleted = matchedIds.length === MISSION3_PAIRS.length;

  const [feedback, setFeedback] = useState<{
    title: string;
    message: string;
    explanation?: string;
    isSuccess: boolean;
  }>({
    title: 'Nối nguyên nhân với hậu quả đúng',
    message:
      'Cậu hãy chọn một thẻ Nguyên nhân bên trái, rồi chọn thẻ Hậu quả tương ứng bên phải (hoặc kéo thả nối cặp) nhé!',
    isSuccess: true,
  });

  const [mascotMood, setMascotMood] = useState<MascotMood>(
    isCompleted ? 'celebrating' : 'curious'
  );

  // Recalculate SVG connector coordinates whenever matchedIds or viewport size changes
  useEffect(() => {
    const computeLines = () => {
      const board = boardRef.current;
      if (!board) return;
      const boardRect = board.getBoundingClientRect();
      const nextLines: LineCoords[] = [];

      matchedIds.forEach((id) => {
        const cEl = causeDotRefs.current[id];
        const eEl = effectDotRefs.current[id];
        if (!cEl || !eEl) return;
        const cRect = cEl.getBoundingClientRect();
        const eRect = eEl.getBoundingClientRect();
        const pairIndex = MISSION3_PAIRS.findIndex((p) => p.id === id);
        nextLines.push({
          id,
          x1: cRect.left + cRect.width / 2 - boardRect.left,
          y1: cRect.top + cRect.height / 2 - boardRect.top,
          x2: eRect.left + eRect.width / 2 - boardRect.left,
          y2: eRect.top + eRect.height / 2 - boardRect.top,
          color: PAIR_COLORS[pairIndex % PAIR_COLORS.length],
        });
      });

      setLines(nextLines);
    };

    computeLines();
    window.addEventListener('resize', computeLines);
    return () => window.removeEventListener('resize', computeLines);
  }, [matchedIds]);

  const tryMatch = (causeId: string, effectId: string) => {
    if (matchedIds.includes(causeId) || matchedIds.includes(effectId)) return;

    setHintPairId(null);

    if (causeId === effectId) {
      const pair = MISSION3_PAIRS.find((p) => p.id === causeId)!;
      const updated = [...matchedIds, causeId];
      const earnedFirstTry = !attemptedWrongIds.includes(causeId);
      const nextFirstTry = earnedFirstTry ? firstTryCount + 1 : firstTryCount;
      onMatchedChange(updated, nextFirstTry);
      setSelectedCauseId(null);
      setWrongEffectId(null);

      if (updated.length === MISSION3_PAIRS.length) {
        soundFX.playVictory();
        setMascotMood('celebrating');
      } else {
        soundFX.playSuccess();
        setMascotMood('happy');
      }

      setFeedback({
        title: `Ghép cặp chính xác: ${pair.causeTitle}`,
        message: 'Tuyệt vời! Cậu đã giải mã đúng hậu quả của nguyên nhân này rồi đấy!',
        explanation: pair.explanation,
        isSuccess: true,
      });
    } else {
      soundFX.playNudge();
      if (!attemptedWrongIds.includes(causeId)) {
        setAttemptedWrongIds((prev) => [...prev, causeId]);
      }
      setWrongEffectId(effectId);
      setMascotMood('encouraging');
      const cause = MISSION3_PAIRS.find((p) => p.id === causeId);
      setFeedback({
        title: 'Cặp này chưa khớp rồi cậu ơi!',
        message: `Cậu thử nghĩ xem "${cause?.causeTitle}" chứa chất gì và sẽ tác động trực tiếp đến điều gì ở cột bên phải nhé!`,
        isSuccess: false,
      });
      setTimeout(() => setWrongEffectId(null), 650);
    }
  };

  const handleHint = () => {
    const remaining = MISSION3_PAIRS.find((p) => !matchedIds.includes(p.id));
    if (!remaining) return;
    soundFX.playDrop();
    setSelectedCauseId(remaining.id);
    setHintPairId(remaining.id);
    setMascotMood('encouraging');
    setFeedback({
      title: `Gợi ý cho "${remaining.causeTitle}"`,
      message:
        remaining.id === 'p1'
          ? 'Rác thải nhựa như túi nilon, dây nhựa có thể quấn hoặc khiến cá nuốt nhầm đấy!'
          : remaining.id === 'p2'
          ? 'Nước thải sinh hoạt thường mang theo nhiều vi khuẩn và mầm bệnh!'
          : remaining.id === 'p3'
          ? 'Nước thải sản xuất từ nhà máy thường chứa nhiều chất độc hại!'
          : 'Phân bón và thuốc trừ sâu rửa trôi làm suy giảm chất lượng nước và hại cả hệ sinh thái!',
      isSuccess: true,
    });
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-sky-200 rounded-2xl px-4 sm:px-6 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <GitMerge className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              Nhiệm vụ 3 · Giải mã hậu quả
            </p>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
              Ghép nối Nguyên nhân và Hậu quả của ô nhiễm nước
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-indigo-50 border-2 border-indigo-300 rounded-xl px-4 py-1.5 font-display font-extrabold text-base sm:text-lg text-indigo-900 tabular-nums">
            Đã ghép: {matchedIds.length}/{MISSION3_PAIRS.length}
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

      {/* Giọt Nước Feedback */}
      <div
        className={`rounded-3xl border-3 p-4 shadow-sm transition-colors ${
          feedback.isSuccess ? 'bg-white border-sky-300' : 'bg-amber-50 border-amber-300'
        }`}
      >
        <div className="flex items-start sm:items-center gap-4">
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
            {feedback.explanation && (
              <p className="mt-2 text-xs sm:text-sm bg-sky-50 border border-sky-200 rounded-xl px-3 py-2 text-sky-950 font-medium">
                <strong>Giải thích:</strong> {feedback.explanation}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Matching Board with SVG Connector Overlay */}
      <div
        ref={boardRef}
        className="relative bg-white/95 border-3 border-sky-200 rounded-3xl p-4 sm:p-6 shadow-md"
      >
        {/* SVG Lines Layer (Desktop/Tablet side-by-side layout) */}
        <svg
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-10"
          aria-hidden="true"
        >
          {lines.map((line) => {
            const dx = Math.abs(line.x2 - line.x1) * 0.45;
            const d = `M ${line.x1} ${line.y1} C ${line.x1 + dx} ${line.y1}, ${
              line.x2 - dx
            } ${line.y2}, ${line.x2} ${line.y2}`;
            return (
              <g key={line.id}>
                <path
                  d={d}
                  stroke={line.color}
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.88"
                />
                <circle cx={line.x1} cy={line.y1} r="6" fill={line.color} />
                <circle cx={line.x2} cy={line.y2} r="6" fill={line.color} />
              </g>
            );
          })}
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch relative z-20">
          {/* Left Column: Causes */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-800 px-1">
              1. Thẻ Nguyên nhân
            </h3>
            {MISSION3_PAIRS.map((pair, idx) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedCauseId === pair.id;
              const isHinted = hintPairId === pair.id;
              const pairColor = PAIR_COLORS[idx % PAIR_COLORS.length];

              return (
                <button
                  key={pair.id}
                  type="button"
                  draggable={!isMatched}
                  onDragStart={(e) => {
                    if (isMatched) return;
                    setSelectedCauseId(pair.id);
                    e.dataTransfer.setData('text/plain', pair.id);
                  }}
                  onClick={() => {
                    if (isMatched) return;
                    soundFX.playDrop();
                    setSelectedCauseId(isSelected ? null : pair.id);
                  }}
                  className={`relative w-full text-left rounded-2xl p-4 border-3 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : isSelected
                      ? 'bg-sky-50 border-sky-500 ring-4 ring-sky-200 scale-[1.01]'
                      : isHinted
                      ? 'bg-amber-50 border-amber-400 ring-4 ring-amber-200'
                      : 'bg-slate-50 hover:bg-sky-50/70 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white ${
                        isMatched ? 'bg-emerald-600' : 'bg-sky-600'
                      }`}
                      style={isMatched ? { backgroundColor: pairColor } : undefined}
                    >
                      <CauseBadgeIcon icon={pair.causeIcon} />
                    </div>
                    <span className="font-bold text-sm sm:text-base leading-snug">
                      {pair.causeTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isMatched && (
                      <span
                        className="md:hidden text-xs font-extrabold text-white px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: pairColor }}
                      >
                        Cặp {idx + 1}
                      </span>
                    )}
                    <span
                      ref={(el) => {
                        causeDotRefs.current[pair.id] = el;
                      }}
                      className={`hidden md:inline-flex w-5 h-5 rounded-full border-3 items-center justify-center ${
                        isMatched
                          ? 'bg-emerald-500 border-white'
                          : isSelected
                          ? 'bg-sky-500 border-sky-200'
                          : 'bg-white border-slate-300'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Center Spacer on Desktop for Connection Curves */}
          <div className="hidden md:flex md:col-span-2 items-center justify-center text-center">
            <span className="text-xs font-bold text-slate-400 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
              {selectedCauseId ? 'Chọn hậu quả →' : 'Chọn 1 cặp'}
            </span>
          </div>

          {/* Right Column: Effects */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-800 px-1">
              2. Thẻ Hậu quả
            </h3>
            {shuffledEffects.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isWrong = wrongEffectId === pair.id;
              const isHinted = hintPairId === pair.id;
              const origIndex = MISSION3_PAIRS.findIndex((p) => p.id === pair.id);
              const pairColor = PAIR_COLORS[origIndex % PAIR_COLORS.length];

              return (
                <button
                  key={pair.id}
                  type="button"
                  onDragOver={(e) => {
                    if (!isMatched) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedCauseId = e.dataTransfer.getData('text/plain') || selectedCauseId;
                    if (draggedCauseId) {
                      tryMatch(draggedCauseId, pair.id);
                    }
                  }}
                  onClick={() => {
                    if (isMatched) return;
                    if (!selectedCauseId) {
                      soundFX.playDrop();
                      setMascotMood('encouraging');
                      setFeedback({
                        title: 'Chọn Nguyên nhân trước nhé!',
                        message:
                          'Cậu hãy chạm vào một thẻ Nguyên nhân ở cột bên trái trước, rồi chạm vào thẻ Hậu quả này nhé!',
                        isSuccess: true,
                      });
                      return;
                    }
                    tryMatch(selectedCauseId, pair.id);
                  }}
                  className={`relative w-full text-left rounded-2xl p-4 border-3 transition-all flex items-center gap-3 cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : isWrong
                      ? 'bg-amber-100 border-amber-500 animate-pulse'
                      : isHinted && selectedCauseId
                      ? 'bg-amber-50 border-amber-400 ring-4 ring-amber-200'
                      : selectedCauseId
                      ? 'bg-indigo-50/70 hover:bg-indigo-100/80 border-indigo-300'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <span
                    ref={(el) => {
                      effectDotRefs.current[pair.id] = el;
                    }}
                    className={`hidden md:inline-flex w-5 h-5 rounded-full border-3 shrink-0 ${
                      isMatched
                        ? 'bg-emerald-500 border-white'
                        : selectedCauseId
                        ? 'bg-indigo-200 border-indigo-400'
                        : 'bg-white border-slate-300'
                    }`}
                  />
                  <span className="font-bold text-sm sm:text-base leading-snug flex-1">
                    {pair.effectText}
                  </span>
                  {isMatched && (
                    <span className="flex items-center gap-1 shrink-0">
                      <span
                        className="md:hidden text-xs font-extrabold text-white px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: pairColor }}
                      >
                        Cặp {origIndex + 1}
                      </span>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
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
          <span>Quay lại Nhiệm vụ 2</span>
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
          <span>Xem Tổng Kết</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
