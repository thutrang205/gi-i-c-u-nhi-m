import React from 'react';
import { MascotMood } from '../data/gameData';

interface GiotNuocProps {
  mood?: MascotMood;
  className?: string;
  size?: number;
}

export const GiotNuoc: React.FC<GiotNuocProps> = ({
  mood = 'happy',
  className = '',
  size = 180,
}) => {
  const isCelebrating = mood === 'celebrating';
  const isWorried = mood === 'worried';
  const isCurious = mood === 'curious';
  const isThinking = mood === 'thinking';

  return (
    <svg
      width={size}
      height={size * 1.12}
      viewBox="0 0 220 246"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      aria-label="Nhân vật Giọt Nước"
    >
      <defs>
        <radialGradient id="dropBodyGrad" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#8be2ff" />
          <stop offset="45%" stopColor="#1ca4f8" />
          <stop offset="100%" stopColor="#0466c8" />
        </radialGradient>
        <linearGradient id="backpackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d99a4e" />
          <stop offset="100%" stopColor="#945721" />
        </linearGradient>
        <linearGradient id="bootGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cd8340" />
          <stop offset="100%" stopColor="#7a4012" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="110" cy="233" rx="58" ry="10" fill="#0f172a" fillOpacity="0.18" />

      {/* Explorer Backpack behind body */}
      <g>
        <rect
          x="30"
          y="108"
          width="48"
          height="74"
          rx="18"
          fill="url(#backpackGrad)"
          stroke="#59300e"
          strokeWidth="3.5"
        />
        <rect
          x="33"
          y="112"
          width="34"
          height="24"
          rx="10"
          fill="#c4813d"
          stroke="#59300e"
          strokeWidth="2.5"
        />
        {/* Golden Compass on Backpack */}
        <circle cx="46" cy="158" r="13" fill="#fcd34d" stroke="#78350f" strokeWidth="2.5" />
        <circle cx="46" cy="158" r="8.5" fill="#fffbeb" />
        <polygon points="46,151 49,158 46,165 43,158" fill="#ef4444" />
        <circle cx="46" cy="158" r="2" fill="#78350f" />
      </g>

      {/* Legs */}
      <path
        d="M88 186 L85 210"
        stroke="#0872d1"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M132 186 L135 210"
        stroke="#0872d1"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Explorer Boots */}
      <g>
        {/* Left Boot */}
        <path
          d="M65 210 C65 202, 95 202, 98 210 L100 223 C100 227, 63 227, 63 221 Z"
          fill="url(#bootGrad)"
          stroke="#4d2609"
          strokeWidth="3"
        />
        <path d="M64 221 L99 221" stroke="#4d2609" strokeWidth="4" strokeLinecap="round" />
        {/* Right Boot */}
        <path
          d="M122 210 C125 202, 155 202, 155 210 L157 221 C157 227, 120 227, 120 223 Z"
          fill="url(#bootGrad)"
          stroke="#4d2609"
          strokeWidth="3"
        />
        <path d="M121 221 L156 221" stroke="#4d2609" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Left Arm */}
      <g
        transform={
          isCelebrating
            ? 'rotate(-36 62 135)'
            : isCurious
            ? 'rotate(15 62 135)'
            : 'rotate(0 62 135)'
        }
      >
        <path
          d="M62 136 Q42 148 36 164"
          stroke="#0f8be8"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="33" cy="168" r="12" fill="#ffffff" stroke="#0353a4" strokeWidth="2.5" />
      </g>

      {/* Main Teardrop Body */}
      <path
        d="M110 14 C110 14, 174 86, 174 134 C174 174, 146 198, 110 198 C74 198, 46 174, 46 134 C46 86, 110 14, 110 14 Z"
        fill="url(#dropBodyGrad)"
        stroke="#0353a4"
        strokeWidth="3.5"
      />

      {/* Glossy Water Highlights */}
      <ellipse
        cx="84"
        cy="78"
        rx="11"
        ry="24"
        transform="rotate(24 84 78)"
        fill="#ffffff"
        fillOpacity="0.48"
      />
      <circle cx="72" cy="108" r="5" fill="#ffffff" fillOpacity="0.55" />

      {/* Backpack Straps over Shoulders */}
      <path
        d="M66 116 Q72 144 63 173"
        stroke="#9a5c24"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M154 116 Q148 144 157 173"
        stroke="#9a5c24"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="61" y="138" width="12" height="7" rx="2" fill="#fbbf24" stroke="#78350f" strokeWidth="1.8" />
      <rect x="147" y="138" width="12" height="7" rx="2" fill="#fbbf24" stroke="#78350f" strokeWidth="1.8" />

      {/* Rosy Cheeks */}
      <ellipse cx="75" cy="138" rx="10" ry="6" fill="#ff7aa2" fillOpacity="0.55" />
      <ellipse cx="145" cy="138" rx="10" ry="6" fill="#ff7aa2" fillOpacity="0.55" />

      {/* Eyes */}
      {isCelebrating ? (
        <g>
          {/* Joyful curved eyes */}
          <path
            d="M78 118 Q90 104 102 118"
            stroke="#0f172a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M118 118 Q130 104 142 118"
            stroke="#0f172a"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          {/* Big expressive eyes */}
          <ellipse cx="90" cy="116" rx="13" ry="16" fill="#0b2545" />
          <ellipse cx="130" cy="116" rx="13" ry="16" fill="#0b2545" />
          <circle cx="90" cy="117" r="9.5" fill="#061428" />
          <circle cx="130" cy="117" r="9.5" fill="#061428" />
          {/* Eye sparkle */}
          <circle cx="85" cy="109" r="4.5" fill="#ffffff" />
          <circle cx="125" cy="109" r="4.5" fill="#ffffff" />
          <circle cx="95" cy="123" r="2.2" fill="#ffffff" />
          <circle cx="135" cy="123" r="2.2" fill="#ffffff" />
        </g>
      )}

      {/* Eyebrows based on mood */}
      {isWorried && (
        <g>
          <path d="M76 96 Q88 94 98 88" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M144 96 Q132 94 122 88" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {isCurious && (
        <g>
          <path d="M76 94 Q90 86 101 92" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M120 96 Q131 94 143 96" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {isThinking && (
        <g>
          <path d="M77 94 Q89 91 100 94" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M120 90 Q132 84 143 91" stroke="#034078" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {(mood === 'happy' || mood === 'encouraging') && (
        <g>
          <path d="M77 94 Q89 87 100 93" stroke="#034078" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M120 93 Q131 87 143 94" stroke="#034078" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}

      {/* Mouth based on mood */}
      {isWorried ? (
        <path
          d="M97 154 Q110 144 123 154"
          stroke="#0f172a"
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
      ) : isThinking ? (
        <path
          d="M101 151 Q110 155 119 150"
          stroke="#0f172a"
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
      ) : isCurious ? (
        <ellipse cx="110" cy="151" rx="7" ry="8" fill="#881337" stroke="#0f172a" strokeWidth="2.5" />
      ) : (
        <g>
          <path
            d="M93 144 Q110 168 127 144 Z"
            fill="#9f1239"
            stroke="#0f172a"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M100 154 Q110 162 120 154" fill="#fb7185" />
        </g>
      )}

      {/* Right Arm (waving / gesturing) */}
      <g
        transform={
          isCelebrating
            ? 'rotate(38 158 135)'
            : mood === 'encouraging' || mood === 'happy'
            ? 'rotate(-16 158 135)'
            : 'rotate(0 158 135)'
        }
      >
        <path
          d="M158 136 Q180 124 188 106"
          stroke="#0f8be8"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="191" cy="100" r="13" fill="#ffffff" stroke="#0353a4" strokeWidth="2.5" />
      </g>
    </svg>
  );
};
