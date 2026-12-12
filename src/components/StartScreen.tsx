import React from 'react';
import { Play, BookOpen, RotateCcw, Sparkles } from 'lucide-react';
import { GiotNuoc } from './GiotNuoc';

interface StartScreenProps {
  hasSavedProgress: boolean;
  onStart: () => void;
  onContinue: () => void;
  onResetAndStart: () => void;
  onOpenGuide: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  hasSavedProgress,
  onStart,
  onContinue,
  onResetAndStart,
  onOpenGuide,
}) => {
  return (
    <section className="relative flex-1 flex flex-col justify-between overflow-hidden min-h-[calc(100vh-68px)] bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100">
      {/* 2.5D Illustrated River Background SVG */}
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5cc8ff" />
            <stop offset="60%" stopColor="#bde9ff" />
            <stop offset="100%" stopColor="#e7f7ff" />
          </linearGradient>
          <linearGradient id="riverStartGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="60%" stopColor="#1d9bf0" />
            <stop offset="100%" stopColor="#4b7b8e" />
          </linearGradient>
          <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ed957" />
            <stop offset="100%" stopColor="#4aa936" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="1440" height="820" fill="url(#skyGrad)" />

        {/* Soft Clouds */}
        <g fill="#ffffff" fillOpacity="0.85">
          <ellipse cx="220" cy="120" rx="110" ry="38" />
          <ellipse cx="275" cy="108" rx="70" ry="32" />
          <ellipse cx="1130" cy="105" rx="130" ry="40" />
          <ellipse cx="1205" cy="95" rx="75" ry="30" />
          <ellipse cx="760" cy="145" rx="95" ry="28" />
        </g>

        {/* Distant City Silhouette */}
        <g fill="#9ecae6" fillOpacity="0.65">
          <rect x="1110" y="160" width="46" height="140" rx="4" />
          <rect x="1165" y="120" width="54" height="180" rx="4" />
          <rect x="1228" y="185" width="42" height="115" rx="4" />
          <rect x="1280" y="145" width="58" height="155" rx="4" />
        </g>

        {/* Rolling Green Hills */}
        <path
          d="M0 320 Q280 235 610 295 T1220 280 L1440 270 L1440 430 L0 430 Z"
          fill="#8be067"
        />
        <path
          d="M0 350 Q350 280 730 330 T1440 315 L1440 470 L0 470 Z"
          fill="#67c446"
        />

        {/* Stone Arch Bridge in Background */}
        <g transform="translate(650, 260)">
          <path
            d="M0 78 Q180 42 360 78 L360 120 L295 120 Q275 82 245 120 L120 120 Q95 82 65 120 L0 120 Z"
            fill="#c7c2b8"
            stroke="#8e887d"
            strokeWidth="3"
          />
          <rect x="0" y="64" width="360" height="14" rx="4" fill="#d9d4ca" />
        </g>

        {/* Flowing River */}
        <path
          d="M580 375 C720 385, 1180 390, 1440 420 L1440 820 L330 820 C420 650, 500 470, 580 375 Z"
          fill="url(#riverStartGrad)"
        />

        {/* Water Ripple Lines */}
        <g stroke="#ffffff" strokeOpacity="0.42" strokeWidth="3" strokeLinecap="round">
          <path d="M740 465 Q820 455 900 468" />
          <path d="M980 510 Q1060 498 1135 512" />
          <path d="M620 570 Q710 558 800 572" />
          <path d="M840 650 Q940 638 1035 654" />
        </g>

        {/* Concrete Drainpipe & Dirty Discharge on Right */}
        <g transform="translate(1220, 345)">
          <path d="M40 95 Q-30 135 -110 170 Q-20 195 120 165 Z" fill="#8b6b4a" fillOpacity="0.65" />
          <ellipse cx="62" cy="70" rx="52" ry="62" fill="#9ca3af" stroke="#4b5563" strokeWidth="5" />
          <ellipse cx="46" cy="70" rx="34" ry="44" fill="#4b5563" />
          <path
            d="M36 74 Q-15 110 -50 175 L15 178 Q42 125 65 88 Z"
            fill="#8d6e4e"
          />
          <ellipse cx="-25" cy="176" rx="68" ry="14" fill="#e5e7eb" fillOpacity="0.7" />
        </g>

        {/* Floating Trash on River */}
        <g className="animate-bob-gentle">
          {/* Blue Bottle */}
          <g transform="translate(1050, 585) rotate(-14)">
            <rect x="0" y="8" width="54" height="22" rx="8" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2.5" />
            <rect x="52" y="13" width="10" height="12" rx="2" fill="#2563eb" />
          </g>
          {/* Pink Bottle */}
          <g transform="translate(930, 680) rotate(10)">
            <rect x="0" y="6" width="46" height="19" rx="7" fill="#fbcfe8" stroke="#ec4899" strokeWidth="2.5" />
            <rect x="-8" y="10" width="8" height="10" rx="2" fill="#db2777" />
          </g>
          {/* Plastic Bag */}
          <g transform="translate(1195, 640) rotate(8)">
            <path
              d="M10 15 Q26 0 42 15 L52 38 Q30 45 4 36 Z"
              fill="#e0f2fe"
              fillOpacity="0.85"
              stroke="#7dd3fc"
              strokeWidth="2.5"
            />
          </g>
        </g>

        {/* Left Lush Riverbank Foreground */}
        <path
          d="M0 390 Q340 410 510 540 Q640 650 760 820 L0 820 Z"
          fill="url(#grassGrad)"
        />
        <path
          d="M0 620 Q290 610 470 820 L0 820 Z"
          fill="#55b83c"
        />

        {/* Riverbank Rocks */}
        <ellipse cx="265" cy="705" rx="145" ry="44" fill="#9ca3af" stroke="#6b7280" strokeWidth="4" />
        <ellipse cx="260" cy="694" rx="122" ry="30" fill="#b4bac4" />
        <ellipse cx="95" cy="740" rx="68" ry="26" fill="#9ca3af" stroke="#6b7280" strokeWidth="3" />

        {/* Colorful Wildflowers */}
        <g>
          <circle cx="95" cy="675" r="9" fill="#fb7185" />
          <circle cx="95" cy="675" r="4" fill="#fde047" />
          <circle cx="155" cy="745" r="8" fill="#fbbf24" />
          <circle cx="155" cy="745" r="3.5" fill="#ffffff" />
          <circle cx="430" cy="742" r="9" fill="#f472b6" />
          <circle cx="430" cy="742" r="4" fill="#fde047" />
        </g>
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 py-5 sm:py-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Wooden Banner Title */}
        <div className="flex justify-center pt-1">
          <div className="relative wood-plaque rounded-3xl px-6 sm:px-12 py-3.5 sm:py-4 text-center max-w-3xl w-full">
            {/* Decorative Leaves */}
            <span
              className="hidden sm:inline-block absolute -top-4 -left-4 text-3xl rotate-[-22deg] select-none"
              aria-hidden="true"
            >
              🌿
            </span>
            <span
              className="hidden sm:inline-block absolute -top-4 -right-4 text-3xl rotate-[22deg] select-none"
              aria-hidden="true"
            >
              🌿
            </span>
            <p className="font-display font-extrabold text-lg sm:text-2xl tracking-wide text-amber-100 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
              TRUY TÌM THỦ PHẠM
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-lime-300 drop-shadow-[0_3px_0_#1e3a1e] leading-tight text-balance">
              BÍ ẨN DÒNG SÔNG XANH
            </h1>
          </div>
        </div>

        {/* Center Hero Layout: Giọt Nước + Speech Bubble + Primary Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 my-auto">
          {/* Mascot Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center order-2 lg:order-1">
            <div className="animate-float-slow">
              <GiotNuoc mood="worried" size={210} className="w-44 sm:w-56 h-auto drop-shadow-xl" />
            </div>
          </div>

          {/* Speech Bubble + CTA Buttons Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-6 order-1 lg:order-2">
            {/* Speech Bubble */}
            <div className="relative bg-amber-50/95 backdrop-blur-sm border-4 border-sky-500 rounded-3xl px-6 py-5 shadow-xl max-w-xl">
              {/* Speech bubble tail pointing left on desktop / down on mobile */}
              <div
                className="hidden lg:block absolute -left-4 top-1/2 -translate-y-1/2 w-7 h-7 bg-amber-50 border-l-4 border-b-4 border-sky-500 rotate-45"
                aria-hidden="true"
              />
              <p className="text-base sm:text-xl font-bold text-slate-800 leading-relaxed">
                “Cậu ơi! Dòng sông quê tớ trước đây rất trong xanh, nhưng giờ lại xuất hiện nhiều
                điều kỳ lạ. Cậu có thể giúp tớ tìm hiểu chuyện gì đang xảy ra không?”
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full sm:w-auto">
              {hasSavedProgress ? (
                <>
                  <button
                    type="button"
                    onClick={onContinue}
                    className="btn-game-orange text-white font-display font-extrabold text-xl sm:text-2xl px-8 py-4 rounded-full flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-6 h-6 fill-white" />
                    <span>TIẾP TỤC HÀNH TRÌNH</span>
                  </button>
                  <button
                    type="button"
                    onClick={onResetAndStart}
                    className="btn-game-emerald text-white font-display font-extrabold text-lg sm:text-xl px-7 py-4 rounded-full flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>CHƠI LẠI TỪ ĐẦU</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onStart}
                  className="btn-game-orange text-white font-display font-extrabold text-xl sm:text-2xl px-9 py-4 rounded-full flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-7 h-7 fill-white" />
                  <span>BẮT ĐẦU KHÁM PHÁ</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenGuide}
                className="btn-game-blue text-white font-display font-extrabold text-lg sm:text-xl px-7 py-4 rounded-full flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-6 h-6" />
                <span>HƯỚNG DẪN CÁCH CHƠI</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Wooden Sign */}
        <div className="flex justify-center lg:justify-end pb-1">
          <div className="wood-plaque rounded-2xl px-6 py-2.5 text-center shadow-lg">
            <p className="font-display font-bold text-base sm:text-lg text-amber-50">
              Cùng nhau bảo vệ nguồn nước nhé! <span className="text-rose-300">♥</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
