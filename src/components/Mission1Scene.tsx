import React, { useState } from 'react';
import { CheckCircle2, Lightbulb, ArrowRight, ArrowLeft, Search } from 'lucide-react';
import { MISSION1_HOTSPOTS, MascotMood, RiverHotspot } from '../data/gameData';
import { GiotNuoc } from './GiotNuoc';
import { soundFX } from '../utils/sound';

interface Mission1SceneProps {
  foundIds: string[];
  onFoundChange: (ids: string[]) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Mission1Scene: React.FC<Mission1SceneProps> = ({
  foundIds,
  onFoundChange,
  onComplete,
  onBack,
}) => {
  const pollutionHotspots = MISSION1_HOTSPOTS.filter((h) => h.isPollution);
  const totalNeeded = pollutionHotspots.length;
  const isCompleted = foundIds.length >= totalNeeded;

  const [activeFeedback, setActiveFeedback] = useState<{
    title: string;
    message: string;
    explanation?: string;
    isSuccess: boolean;
  }>({
    title: 'Quan sát dòng sông nhé!',
    message:
      'Cậu hãy chạm vào những chi tiết trên bức tranh cho thấy nguồn nước đang bị ô nhiễm nhé! (Tìm đủ 4 dấu hiệu)',
    isSuccess: true,
  });

  const [mascotMood, setMascotMood] = useState<MascotMood>(
    isCompleted ? 'celebrating' : 'curious'
  );
  const [hintTargetId, setHintTargetId] = useState<string | null>(null);

  const handleHotspotClick = (hotspot: RiverHotspot) => {
    setHintTargetId(null);

    if (hotspot.isPollution) {
      const alreadyFound = foundIds.includes(hotspot.id);
      if (!alreadyFound) {
        const updated = [...foundIds, hotspot.id];
        onFoundChange(updated);
        if (updated.length >= totalNeeded) {
          soundFX.playVictory();
          setMascotMood('celebrating');
        } else {
          soundFX.playSuccess();
          setMascotMood('happy');
        }
      } else {
        soundFX.playDrop();
        setMascotMood('happy');
      }

      setActiveFeedback({
        title: `Đã tìm thấy: ${hotspot.shortTitle}`,
        message: hotspot.mascotReply,
        explanation: hotspot.explanation,
        isSuccess: true,
      });
    } else {
      // Non-polluting area clicked: NO penalty, gentle clue!
      soundFX.playNudge();
      setMascotMood('encouraging');
      setActiveFeedback({
        title: `Quan sát lại nhé: ${hotspot.shortTitle}`,
        message: hotspot.mascotReply,
        explanation: hotspot.explanation,
        isSuccess: false,
      });
    }
  };

  const handleHint = () => {
    const remaining = pollutionHotspots.filter((h) => !foundIds.includes(h.id));
    if (remaining.length === 0) return;
    const next = remaining[0];
    soundFX.playDrop();
    setHintTargetId(next.id);
    setMascotMood('encouraging');
    setActiveFeedback({
      title: 'Gợi ý từ Giọt Nước',
      message: `Cậu thử quan sát khu vực đang phát sáng nhấp nháy trên sông xem có điều gì bất thường không nhé!`,
      isSuccess: true,
    });
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Mission Title Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-sky-200 rounded-2xl px-4 sm:px-6 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
              Nhiệm vụ 1 · Khám phá hiện trường
            </p>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
              Tìm các dấu hiệu nguồn nước bị ô nhiễm
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-sky-50 border-2 border-sky-300 rounded-xl px-4 py-1.5 font-display font-extrabold text-base sm:text-lg text-sky-900 tabular-nums">
            Đã tìm: {foundIds.length}/{totalNeeded}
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

      {/* Two-Zone Sandbox Layout: Wide Interactive Scene + Companion/Clue Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Main Interactive River Canvas */}
        <div className="lg:col-span-8 bg-white rounded-3xl border-4 border-sky-300 shadow-lg overflow-hidden">
          <div className="relative w-full aspect-[1000/560] bg-sky-200">
            <svg
              viewBox="0 0 1000 560"
              className="w-full h-full select-none"
              role="img"
              aria-label="Cảnh dòng sông tương tác - Nhấn vào các dấu hiệu ô nhiễm"
            >
              <defs>
                <linearGradient id="m1Sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60c8ff" />
                  <stop offset="100%" stopColor="#d8f3ff" />
                </linearGradient>
                <linearGradient id="m1RiverClean" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2dd4bf" />
                  <stop offset="45%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <radialGradient id="murkyPlume" cx="72%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#785535" stopOpacity="0.92" />
                  <stop offset="60%" stopColor="#91734d" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#91734d" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Sky & Sun */}
              <rect width="1000" height="560" fill="url(#m1Sky)" />
              <circle cx="95" cy="72" r="38" fill="#fde047" />
              <circle cx="95" cy="72" r="50" fill="#fde047" fillOpacity="0.28" />

              {/* Clouds */}
              <g fill="#ffffff" fillOpacity="0.88">
                <ellipse cx="260" cy="70" rx="68" ry="22" />
                <ellipse cx="300" cy="60" rx="45" ry="20" />
                <ellipse cx="670" cy="62" rx="82" ry="24" />
                <ellipse cx="720" cy="54" rx="48" ry="18" />
              </g>

              {/* Distant Hills */}
              <path
                d="M0 195 Q220 135 480 182 T1000 175 L1000 260 L0 260 Z"
                fill="#8be067"
              />

              {/* Stone Bridge & Trees (Healthy Nature Hotspot) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Cây xanh và cầu đá ven sông"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[5])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[5]);
                  }
                }}
                className="cursor-pointer focus:outline-none group"
              >
                {/* Bridge */}
                <path
                  d="M270 185 Q410 155 550 185 L550 225 L485 225 Q470 194 452 225 L368 225 Q350 194 335 225 L270 225 Z"
                  fill="#d6d3cb"
                  stroke="#78716c"
                  strokeWidth="2.5"
                />
                <rect x="270" y="175" width="280" height="11" rx="4" fill="#e7e5e4" />
                {/* Trees */}
                <rect x="332" y="150" width="12" height="32" fill="#7c4a21" />
                <circle cx="338" cy="135" r="24" fill="#22c55e" />
                <circle cx="354" cy="144" r="18" fill="#16a34a" />
                <rect x="466" y="146" width="12" height="36" fill="#7c4a21" />
                <circle cx="472" cy="132" r="26" fill="#22c55e" />
                <circle cx="454" cy="142" r="18" fill="#15803d" />
              </g>

              {/* River Body */}
              <path
                d="M0 245 Q240 210 470 245 T1000 230 L1000 500 Q720 530 430 495 T0 520 Z"
                fill="url(#m1RiverClean)"
              />

              {/* Grassy Banks (Top & Bottom) */}
              <path
                d="M0 205 Q210 190 420 222 T1000 205 L1000 250 Q730 232 470 248 T0 252 Z"
                fill="#55b83c"
              />
              <path
                d="M0 440 Q180 420 340 470 Q640 520 1000 470 L1000 560 L0 560 Z"
                fill="#67c446"
              />
              <path
                d="M0 475 Q240 465 440 525 L0 560 Z"
                fill="#4aa936"
              />

              {/* Animated Clean Water Sparkles on Left */}
              <g className="animate-wave-shift" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round">
                <path d="M90 290 Q135 280 180 290" />
                <path d="M120 330 Q165 320 210 330" />
                <path d="M260 285 Q310 275 360 285" />
                <path d="M370 345 Q425 335 480 345" />
              </g>

              {/* 5. CLEAN CONTROL ZONE (Khu vực nước trong xanh để đối chiếu) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Khu vực nước trong xanh để đối chiếu"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[4])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[4]);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="170" cy="295" r="56" fill="transparent" />
                {/* Water Lilies */}
                <ellipse cx="135" cy="308" rx="22" ry="10" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
                <path d="M135 308 L152 303" stroke="#38bdf8" strokeWidth="4" />
                <circle cx="130" cy="298" r="8" fill="#f472b6" />
                <ellipse cx="205" cy="285" rx="18" ry="8" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
                {/* Healthy Happy Swimming Fish */}
                <g transform="translate(155, 316)">
                  <ellipse cx="14" cy="8" rx="14" ry="8" fill="#fb923c" stroke="#c2410c" strokeWidth="1.8" />
                  <polygon points="0,8 -9,2 -9,14" fill="#fb923c" stroke="#c2410c" strokeWidth="1.5" />
                  <circle cx="20" cy="6" r="2" fill="#0f172a" />
                  <circle cx="29" cy="2" r="2.2" fill="#e0f2fe" />
                  <circle cx="33" cy="-4" r="3" fill="#e0f2fe" />
                </g>
                {/* Sparkle */}
                <path d="M182 268 L185 276 L193 279 L185 282 L182 290 L179 282 L171 279 L179 276 Z" fill="#ffffff" />
                <text x="170" y="256" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" stroke="#0369a1" strokeWidth="3" paintOrder="stroke">
                  Nước trong xanh
                </text>
              </g>

              {/* 3. MURKY WATER FROM DRAINPIPE (Nước có màu bất thường) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Nước có màu bất thường chảy từ ống xả"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[2])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[2]);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {/* Murky brown plume */}
                <ellipse cx="775" cy="318" rx="150" ry="72" fill="url(#murkyPlume)" />
                {/* Drainpipe */}
                <g transform="translate(865, 200)">
                  <ellipse cx="52" cy="48" rx="34" ry="42" fill="#9ca3af" stroke="#4b5563" strokeWidth="4" />
                  <ellipse cx="42" cy="48" rx="22" ry="29" fill="#374151" />
                  {/* Dirty liquid pouring */}
                  <path d="M35 50 Q-5 75 -30 120 L18 122 Q36 85 52 60 Z" fill="#7c5b3b" />
                  {/* Foam & strange bubbles */}
                  <circle cx="-18" cy="118" r="10" fill="#e7e5e4" fillOpacity="0.82" />
                  <circle cx="-2" cy="126" r="13" fill="#d6d3d1" fillOpacity="0.85" />
                  <circle cx="-35" cy="128" r="8" fill="#e7e5e4" fillOpacity="0.8" />
                  <circle cx="24" cy="123" r="9" fill="#d6d3d1" fillOpacity="0.8" />
                </g>
              </g>

              {/* 1. FLOATING PLASTIC BOTTLES & NYLON BAGS (Túi nilon và chai nhựa trôi trên mặt nước) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Túi nilon và chai nhựa trôi trên mặt nước"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[0])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[0]);
                  }
                }}
                className="cursor-pointer focus:outline-none animate-bob-gentle"
              >
                <circle cx="505" cy="392" r="58" fill="transparent" />
                {/* Plastic Bag */}
                <path
                  d="M460 368 Q478 345 496 368 L508 402 Q480 412 448 398 Z"
                  fill="#e0f2fe"
                  fillOpacity="0.9"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                <path d="M465 362 Q472 346 476 360" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                <path d="M482 360 Q488 346 492 362" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                {/* Blue Plastic Bottle */}
                <g transform="translate(502, 386) rotate(-14)">
                  <rect x="0" y="6" width="48" height="20" rx="7" fill="#bfdbfe" stroke="#2563eb" strokeWidth="2.2" />
                  <rect x="14" y="6" width="16" height="20" fill="#60a5fa" />
                  <rect x="48" y="10" width="9" height="11" rx="2" fill="#1d4ed8" />
                </g>
                {/* Pink Bottle */}
                <g transform="translate(465, 412) rotate(12)">
                  <rect x="0" y="5" width="40" height="17" rx="6" fill="#fbcfe8" stroke="#db2777" strokeWidth="2" />
                  <rect x="-7" y="8" width="7" height="10" rx="2" fill="#be185d" />
                </g>
              </g>

              {/* 2. BANK TRASH (Rác thải mắc ở bờ sông) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Rác thải mắc ở bờ sông"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[1])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[1]);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="215" cy="430" r="54" fill="transparent" />
                {/* Reeds */}
                <path d="M168 455 Q162 415 172 395" stroke="#15803d" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M180 458 Q186 420 194 402" stroke="#166534" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M254 462 Q262 426 270 410" stroke="#15803d" strokeWidth="4" fill="none" strokeLinecap="round" />
                {/* Crushed Can */}
                <g transform="translate(182, 422) rotate(-18)">
                  <rect x="0" y="0" width="28" height="16" rx="4" fill="#fca5a5" stroke="#b91c1c" strokeWidth="2" />
                  <line x1="9" y1="2" x2="9" y2="14" stroke="#b91c1c" strokeWidth="1.5" />
                </g>
                {/* Plastic Cup & Snack Wrapper */}
                <g transform="translate(216, 434) rotate(16)">
                  <polygon points="0,0 24,0 20,22 4,22" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
                  <line x1="-2" y1="0" x2="26" y2="0" stroke="#ef4444" strokeWidth="3" />
                </g>
                <g transform="translate(230, 412) rotate(-8)">
                  <rect x="0" y="0" width="26" height="18" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
                </g>
              </g>

              {/* 4. AFFECTED FISH (Cá có dấu hiệu bị ảnh hưởng) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Cá có dấu hiệu bị ảnh hưởng bởi nước ô nhiễm"
                onClick={() => handleHotspotClick(MISSION1_HOTSPOTS[3])}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHotspotClick(MISSION1_HOTSPOTS[3]);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="655" cy="435" r="52" fill="transparent" />
                {/* Sluggish/Dizzy Fish 1 */}
                <g transform="translate(625, 428) rotate(12)">
                  <ellipse cx="22" cy="12" rx="22" ry="12" fill="#cbd5e1" stroke="#475569" strokeWidth="2.2" />
                  <polygon points="0,12 -12,4 -12,20" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
                  {/* Dizzy swirl eye */}
                  <circle cx="33" cy="9" r="3.5" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
                  <path d="M31 7 L35 11 M35 7 L31 11" stroke="#334155" strokeWidth="1.5" />
                  <path d="M34 17 Q38 15 41 18" stroke="#334155" strokeWidth="1.8" fill="none" />
                </g>
                {/* Sluggish Fish 2 */}
                <g transform="translate(668, 444) rotate(-8)">
                  <ellipse cx="16" cy="9" rx="16" ry="9" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                  <polygon points="32,9 41,3 41,15" fill="#94a3b8" stroke="#475569" strokeWidth="1.8" />
                  <path d="M6 7 L10 10 M10 7 L6 10" stroke="#334155" strokeWidth="1.5" />
                </g>
                {/* Worried bubble */}
                <circle cx="660" cy="408" r="5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="670" cy="396" r="3.5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
              </g>

              {/* Visual Indicators for Found Pollution Signs & Hint Pulse */}
              {pollutionHotspots.map((hotspot) => {
                const isFound = foundIds.includes(hotspot.id);
                const isHinted = hintTargetId === hotspot.id;
                return (
                  <g key={hotspot.id} className="pointer-events-none">
                    {isHinted && !isFound && (
                      <circle
                        cx={hotspot.cx}
                        cy={hotspot.cy}
                        r={hotspot.r}
                        fill="#fbbf24"
                        fillOpacity="0.22"
                        stroke="#f59e0b"
                        strokeWidth="5"
                        strokeDasharray="10 6"
                        className="animate-pulse"
                      />
                    )}
                    {isFound && (
                      <g>
                        <circle
                          cx={hotspot.cx}
                          cy={hotspot.cy}
                          r={hotspot.r}
                          fill="#10b981"
                          fillOpacity="0.14"
                          stroke="#10b981"
                          strokeWidth="4"
                          strokeDasharray="9 5"
                        />
                        <circle
                          cx={hotspot.cx + hotspot.r * 0.68}
                          cy={hotspot.cy - hotspot.r * 0.68}
                          r="17"
                          fill="#10b981"
                          stroke="#ffffff"
                          strokeWidth="3"
                        />
                        <path
                          d={`M${hotspot.cx + hotspot.r * 0.68 - 7} ${
                            hotspot.cy - hotspot.r * 0.68
                          } L${hotspot.cx + hotspot.r * 0.68 - 2} ${
                            hotspot.cy - hotspot.r * 0.68 + 6
                          } L${hotspot.cx + hotspot.r * 0.68 + 8} ${
                            hotspot.cy - hotspot.r * 0.68 - 5
                          }`}
                          stroke="#ffffff"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="px-4 py-2.5 bg-sky-50 border-t border-sky-200 text-xs sm:text-sm font-semibold text-sky-900 flex flex-wrap items-center justify-between gap-2">
            <span>Mẹo: Nhấn trực tiếp vào các vị trí trên dòng sông để kiểm tra.</span>
            <span className="text-sky-700">Có 1 vùng nước sạch để cậu so sánh đấy!</span>
          </div>
        </div>

        {/* Right Companion & Discovery Log Panel */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Giọt Nước Feedback Card */}
          <div
            className={`rounded-3xl border-3 p-4 shadow-md transition-colors ${
              activeFeedback.isSuccess
                ? 'bg-white border-sky-300'
                : 'bg-amber-50 border-amber-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0 -mt-1">
                <GiotNuoc mood={mascotMood} size={86} />
              </div>
              <div className="flex-1 min-w-0">
                <h2
                  className={`font-display font-extrabold text-base sm:text-lg leading-snug ${
                    activeFeedback.isSuccess ? 'text-sky-800' : 'text-amber-900'
                  }`}
                >
                  {activeFeedback.title}
                </h2>
                <p className="text-sm font-semibold text-slate-700 mt-1 leading-relaxed">
                  “{activeFeedback.message}”
                </p>
                {activeFeedback.explanation && (
                  <p className="mt-2 text-xs sm:text-sm bg-sky-50 border border-sky-200 rounded-xl p-2.5 text-sky-950 font-medium leading-relaxed">
                    <strong>Kiến thức khoa học:</strong> {activeFeedback.explanation}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Discovered Signs Checklist */}
          <div className="bg-white rounded-3xl border-2 border-sky-200 p-4 shadow-sm flex flex-col gap-2.5">
            <h3 className="font-display font-extrabold text-base text-slate-900">
              Hồ sơ dấu hiệu ô nhiễm ({foundIds.length}/{totalNeeded})
            </h3>
            <div className="space-y-2">
              {pollutionHotspots.map((item, idx) => {
                const found = foundIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2.5 rounded-2xl px-3 py-2.5 border transition-all ${
                      found
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    {found ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <span className="w-5 h-5 rounded-full border-2 border-slate-300 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                    )}
                    <span className="text-sm font-bold leading-snug">
                      {found ? item.shortTitle : 'Dấu hiệu chưa được khám phá...'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-3 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-300 text-slate-700 font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              disabled={!isCompleted}
              onClick={onComplete}
              className={`flex-1 py-3.5 px-5 rounded-full font-display font-extrabold text-base sm:text-lg flex items-center justify-center gap-2 transition-all ${
                isCompleted
                  ? 'btn-game-orange text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 border-2 border-slate-300 cursor-not-allowed'
              }`}
            >
              <span>Tiếp tục Nhiệm vụ 2</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
