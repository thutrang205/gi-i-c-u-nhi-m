import React, { useState } from 'react';
import {
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  Send,
  Sparkles,
  Search,
  AlertTriangle,
  GitMerge,
} from 'lucide-react';
import { REFLECTION_OPTIONS } from '../data/gameData';
import { GiotNuoc } from './GiotNuoc';
import { soundFX } from '../utils/sound';

interface SummaryScreenProps {
  foundSignsCount: number;
  pollutingCausesFoundCount: number;
  matchedPairsCount: number;
  savedReflectionOptionId: string | null;
  savedReflectionNote: string;
  onSaveReflection: (optionId: string, note: string) => void;
  onReplay: () => void;
  onBack: () => void;
}

const ExplorerBadgeSVG: React.FC = () => (
  <svg
    viewBox="0 0 180 200"
    className="w-36 h-40 sm:w-40 sm:h-44 mx-auto drop-shadow-lg select-none"
    aria-label="Huy hiệu Nhà thám hiểm nguồn nước"
  >
    <defs>
      <linearGradient id="goldRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
      <radialGradient id="badgeCore" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0369a1" />
      </radialGradient>
    </defs>
    {/* Ribbons */}
    <polygon points="55,125 32,190 58,176 74,194 90,135" fill="#0284c7" stroke="#075985" strokeWidth="2.5" />
    <polygon points="125,125 148,190 122,176 106,194 90,135" fill="#0ea5e9" stroke="#075985" strokeWidth="2.5" />
    {/* Starburst Scalloped Seal */}
    <circle cx="90" cy="82" r="64" fill="url(#goldRim)" stroke="#92400e" strokeWidth="3.5" />
    <circle cx="90" cy="82" r="53" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
    <circle cx="90" cy="82" r="46" fill="url(#badgeCore)" />
    {/* Water Drop Emblem */}
    <path
      d="M90 46 C90 46, 114 73, 114 91 C114 105, 103 115, 90 115 C77 115, 66 105, 66 91 C66 73, 90 46, 90 46 Z"
      fill="#7dd3fc"
      stroke="#ffffff"
      strokeWidth="3"
    />
    <ellipse cx="82" cy="82" rx="4" ry="9" transform="rotate(20 82 82)" fill="#ffffff" fillOpacity="0.65" />
    {/* Three Golden Stars */}
    <polygon points="90,26 93,33 101,33 95,38 97,45 90,41 83,45 85,38 79,33 87,33" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
    <polygon points="56,42 58,47 63,47 59,50 60,55 56,52 52,55 53,50 49,47 54,47" fill="#fde047" stroke="#b45309" strokeWidth="1" />
    <polygon points="124,42 126,47 131,47 127,50 128,55 124,52 120,55 121,50 117,47 122,47" fill="#fde047" stroke="#b45309" strokeWidth="1" />
  </svg>
);

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  foundSignsCount,
  pollutingCausesFoundCount,
  matchedPairsCount,
  savedReflectionOptionId,
  savedReflectionNote,
  onSaveReflection,
  onReplay,
  onBack,
}) => {
  const [riverView, setRiverView] = useState<'after' | 'before'>('after');
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    savedReflectionOptionId || ''
  );
  const [noteText, setNoteText] = useState<string>(savedReflectionNote || '');
  const [submitted, setSubmitted] = useState<boolean>(Boolean(savedReflectionOptionId));
  const [validationError, setValidationError] = useState<string>('');

  const selectedOption = REFLECTION_OPTIONS.find((o) => o.id === selectedOptionId);

  const handleReflectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOptionId) {
      soundFX.playNudge();
      setValidationError('Cậu hãy chọn một phương án hành động ở trên nhé!');
      return;
    }
    if (noteText.trim().length < 4) {
      soundFX.playNudge();
      setValidationError('Cậu hãy viết thêm một câu giải thích ngắn gọn lý do vì sao cậu chọn cách đó nhé!');
      return;
    }
    setValidationError('');
    soundFX.playVictory();
    setSubmitted(true);
    onSaveReflection(selectedOptionId, noteText.trim());
  };

  return (
    <section className="max-w-7xl mx-auto w-full px-3 sm:px-6 py-5 sm:py-7 flex flex-col gap-6">
      {/* Victory Hero Banner */}
      <div className="bg-gradient-to-br from-sky-600 via-cyan-600 to-emerald-600 rounded-3xl p-5 sm:p-8 text-white shadow-xl border-4 border-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 flex justify-center">
            <div className="animate-float-slow">
              <GiotNuoc mood="celebrating" size={160} />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3.5 py-1 rounded-full text-xs sm:text-sm font-extrabold">
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>BÍ MẬT ĐÃ ĐƯỢC GIẢI MÃ</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight text-balance">
              Dòng sông xanh đã hồi sinh rồi!
            </h1>
            <div className="bg-white text-slate-800 rounded-2xl p-4 shadow-md border-2 border-sky-200">
              <p className="text-sm sm:text-base font-bold leading-relaxed">
                “Cảm ơn cậu! Nhờ có cậu, chúng ta đã tìm ra những nguyên nhân khiến nguồn nước bị ô
                nhiễm và hiểu được hậu quả của chúng.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col items-center text-center bg-white/15 backdrop-blur-sm rounded-3xl p-4 border border-white/30">
            <ExplorerBadgeSVG />
            <div className="font-display font-extrabold text-base sm:text-lg text-amber-200 mt-1">
              Huy hiệu
            </div>
            <div className="font-display font-extrabold text-sm sm:text-base text-white">
              Nhà thám hiểm nguồn nước
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border-2 border-sky-200 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">Dấu hiệu ô nhiễm tìm được</div>
            <div className="font-display font-extrabold text-2xl text-sky-900 tabular-nums">
              {foundSignsCount}/4 dấu hiệu
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-emerald-200 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">Nguyên nhân xác định đúng</div>
            <div className="font-display font-extrabold text-2xl text-emerald-900 tabular-nums">
              {pollutingCausesFoundCount}/4 nguyên nhân
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-indigo-200 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <GitMerge className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">Cặp hậu quả ghép đúng</div>
            <div className="font-display font-extrabold text-2xl text-indigo-900 tabular-nums">
              {matchedPairsCount}/4 cặp
            </div>
          </div>
        </div>
      </div>

      {/* Before & After River Comparison + Application Question */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Before & After River Showcase */}
        <div className="lg:col-span-6 bg-white border-2 border-sky-200 rounded-3xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Dòng sông Trước & Sau khi khám phá
            </h2>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setRiverView('before')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                  riverView === 'before'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trước khi khám phá
              </button>
              <button
                type="button"
                onClick={() => setRiverView('after')}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                  riverView === 'after'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sau khi bảo vệ
              </button>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border-2 border-sky-200 aspect-[16/10] bg-sky-100">
            {riverView === 'before' ? (
              <svg viewBox="0 0 640 400" className="w-full h-full" aria-label="Dòng sông khi bị ô nhiễm">
                <rect width="640" height="400" fill="#cbd5e1" />
                <path d="M0 130 Q320 100 640 135 L640 400 L0 400 Z" fill="#64748b" />
                <path d="M0 165 Q320 140 640 165 L640 340 Q320 360 0 340 Z" fill="#7c6348" />
                <path d="M0 320 Q320 340 640 315 L640 400 L0 400 Z" fill="#658c4a" />
                {/* Drainpipe pouring dirty water */}
                <rect x="520" y="135" width="75" height="36" rx="8" fill="#475569" />
                <path d="M525 155 Q480 180 460 225 L505 228 Q522 190 540 165 Z" fill="#5c4028" />
                {/* Plastic Trash */}
                <rect x="160" y="230" width="44" height="18" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" transform="rotate(-12 160 230)" />
                <path d="M295 250 Q315 230 335 250 L345 280 L285 278 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
                <rect x="95" y="325" width="30" height="16" rx="4" fill="#fca5a5" stroke="#991b1b" strokeWidth="2" />
                {/* Dizzy fish */}
                <ellipse cx="410" cy="275" rx="22" ry="11" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                <polygon points="388,275 376,267 376,283" fill="#94a3b8" />
                <text x="20" y="34" fill="#ffffff" fontSize="16" fontWeight="800" stroke="#334155" strokeWidth="3" paintOrder="stroke">
                  Trước: Nước đục, nhiều rác nhựa, cá yếu ớt
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 640 400" className="w-full h-full" aria-label="Dòng sông sau khi được bảo vệ">
                <defs>
                  <linearGradient id="cleanAfterRiver" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                </defs>
                <rect width="640" height="400" fill="#bae6fd" />
                <circle cx="80" cy="58" r="28" fill="#fde047" />
                <path d="M0 140 Q320 110 640 140 L640 400 L0 400 Z" fill="#7ed957" />
                {/* Clean Sparkling River */}
                <path d="M0 165 Q320 140 640 165 L640 340 Q320 360 0 340 Z" fill="url(#cleanAfterRiver)" />
                {/* Water Lilies & Flowers */}
                <ellipse cx="140" cy="220" rx="24" ry="11" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
                <circle cx="136" cy="209" r="9" fill="#f472b6" />
                <ellipse cx="485" cy="210" rx="22" ry="10" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
                <circle cx="485" cy="200" r="8" fill="#fb7185" />
                {/* Happy Swimming Fish */}
                <g transform="translate(260, 240)">
                  <ellipse cx="20" cy="10" rx="20" ry="11" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
                  <polygon points="0,10 -12,2 -12,18" fill="#fb923c" stroke="#c2410c" strokeWidth="1.5" />
                  <circle cx="28" cy="8" r="2.5" fill="#0f172a" />
                </g>
                <g transform="translate(350, 275)">
                  <ellipse cx="16" cy="8" rx="16" ry="9" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
                  <polygon points="0,8 -10,2 -10,14" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
                  <circle cx="22" cy="6" r="2" fill="#0f172a" />
                </g>
                {/* Clean Bank & Recycling Bin */}
                <path d="M0 320 Q320 340 640 315 L640 400 L0 400 Z" fill="#55b83c" />
                <rect x="520" y="285" width="28" height="36" rx="4" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
                <circle cx="190" cy="360" r="7" fill="#fb7185" />
                <circle cx="230" cy="370" r="7" fill="#fde047" />
                <text x="20" y="34" fill="#ffffff" fontSize="16" fontWeight="800" stroke="#0369a1" strokeWidth="3" paintOrder="stroke">
                  Sau: Nước trong xanh, cá khỏe mạnh, bờ sông sạch đẹp!
                </text>
              </svg>
            )}
          </div>

          <p className="text-sm text-slate-700 font-medium leading-relaxed">
            {riverView === 'before'
              ? 'Khi rác thải nhựa, nước thải chưa xử lý và hóa chất bị xả xuống sông, nguồn nước đổi màu đục, có mùi và đe dọa sự sống của sinh vật thủy sinh.'
              : 'Khi mọi người cùng nhau bỏ rác đúng nơi quy định và xử lý nước thải an toàn, dòng sông sẽ giữ được vẻ trong xanh cho cá và con người!'}
          </p>
        </div>

        {/* Final Application Question */}
        <div className="lg:col-span-6 bg-white border-2 border-amber-300 rounded-3xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <form onSubmit={handleReflectionSubmit} className="flex flex-col gap-3.5 h-full">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Câu hỏi vận dụng thực tế
              </p>
              <h2 className="font-display font-extrabold text-xl text-slate-900 mt-0.5">
                “Nếu nhìn thấy một người vứt rác xuống ao, hồ hoặc sông, cậu sẽ làm gì?”
              </h2>
            </div>

            <div className="space-y-2.5">
              {REFLECTION_OPTIONS.map((opt) => {
                const chosen = selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundFX.playDrop();
                      setSelectedOptionId(opt.id);
                      setSubmitted(false);
                      setValidationError('');
                    }}
                    className={`w-full text-left rounded-2xl p-3.5 border-2 transition-all flex items-start gap-3 cursor-pointer ${
                      chosen
                        ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200 text-sky-950'
                        : 'bg-slate-50 hover:bg-sky-50/50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        chosen ? 'border-sky-600 bg-sky-600 text-white' : 'border-slate-400 bg-white'
                      }`}
                    >
                      {chosen && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    <span className="text-sm font-bold leading-snug">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="reflection-note"
                className="block text-sm font-bold text-slate-800 mb-1.5"
              >
                Giải thích ngắn của cậu (vì sao cậu chọn cách làm đó?):
              </label>
              <textarea
                id="reflection-note"
                rows={3}
                value={noteText}
                onChange={(e) => {
                  setNoteText(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Ví dụ: Vì bỏ rác đúng nơi sẽ giúp dòng sông không bị ô nhiễm và bảo vệ các chú cá..."
                className="w-full rounded-2xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none p-3 text-sm font-medium text-slate-800 bg-slate-50 focus:bg-white"
              />
            </div>

            {validationError && (
              <p className="text-xs sm:text-sm font-bold text-rose-600">{validationError}</p>
            )}

            {submitted && selectedOption ? (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3.5 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm font-semibold text-emerald-950 leading-relaxed">
                  <div className="font-extrabold text-emerald-800 mb-0.5">
                    Giọt Nước khen ngợi cậu:
                  </div>
                  “{selectedOption.feedback}”
                </div>
              </div>
            ) : (
              <button
                type="submit"
                className="btn-game-emerald text-white font-display font-extrabold text-base sm:text-lg py-3 px-6 rounded-full flex items-center justify-center gap-2 cursor-pointer self-start"
              >
                <Send className="w-4 h-4" />
                <span>Gửi câu trả lời của tớ</span>
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-300 text-slate-700 font-bold text-sm flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Nhiệm vụ 3</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="btn-game-orange text-white font-display font-extrabold text-lg px-8 py-3.5 rounded-full flex items-center gap-2.5 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Chơi lại từ đầu</span>
        </button>
      </div>
    </section>
  );
};
