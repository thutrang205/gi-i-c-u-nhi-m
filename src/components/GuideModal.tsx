import React from 'react';
import { X, Search, Hand, GitMerge, Award } from 'lucide-react';
import { GiotNuoc } from './GiotNuoc';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border-4 border-sky-400 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 to-cyan-500 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">
              🧭
            </span>
            <h2 id="guide-title" className="font-display font-extrabold text-xl sm:text-2xl">
              Hướng Dẫn Cách Chơi
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hướng dẫn"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center gap-4 bg-sky-50 border-2 border-sky-200 rounded-2xl p-4">
            <div className="shrink-0">
              <GiotNuoc mood="encouraging" size={86} />
            </div>
            <p className="text-sm sm:text-base font-semibold text-sky-950 leading-relaxed">
              “Chào cậu! Tớ là <span className="text-sky-600 font-extrabold">Giọt Nước</span>. Cậu
              hãy cùng tớ vượt qua <span className="text-amber-600 font-extrabold">3 nhiệm vụ</span>{' '}
              để giải mã bí ẩn của dòng sông xanh nhé. Sai cũng đừng lo, tớ luôn có gợi ý giúp cậu!”
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-4 flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Nhiệm vụ 1: Khám phá hiện trường
              </h3>
              <p className="text-sm text-slate-700 leading-snug">
                Quan sát bức tranh dòng sông và nhấn vào 4 dấu hiệu cho thấy nước đang bị ô nhiễm.
              </p>
            </div>

            <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Hand className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Nhiệm vụ 2: Truy tìm nguyên nhân
              </h3>
              <p className="text-sm text-slate-700 leading-snug">
                Kéo thả (hoặc chạm chọn) các thẻ hành vi vào đúng nhóm gây ô nhiễm hay hành vi an toàn.
              </p>
            </div>

            <div className="bg-sky-50/70 border-2 border-sky-200 rounded-2xl p-4 flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                <GitMerge className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Nhiệm vụ 3: Giải mã hậu quả
              </h3>
              <p className="text-sm text-slate-700 leading-snug">
                Nối từng thẻ nguyên nhân với thẻ hậu quả tương ứng để hoàn thành hồ sơ điều tra.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-sm font-medium text-emerald-900">
            <Award className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>
              Hoàn thành cả 3 nhiệm vụ để khôi phục dòng sông xanh và nhận{' '}
              <strong>Huy hiệu Nhà thám hiểm nguồn nước</strong>!
            </span>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn-game-orange text-white font-display font-extrabold text-lg px-8 py-3 rounded-full cursor-pointer"
            >
              Tớ đã hiểu, bắt đầu thôi!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
