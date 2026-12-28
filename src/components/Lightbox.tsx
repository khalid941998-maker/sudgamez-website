import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GameScreenshot } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface LightboxProps {
  screenshots: GameScreenshot[];
  index: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  screenshots,
  index,
  onClose,
  onChangeIndex,
}) => {
  const { lang, isRtl } = useLanguage();
  const total = screenshots.length;
  const current = screenshots[index];

  const handleNext = () => onChangeIndex((index + 1) % total);
  const handlePrev = () => onChangeIndex((index - 1 + total) % total);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') (isRtl ? handlePrev() : handleNext());
      else if (e.key === 'ArrowLeft') (isRtl ? handleNext() : handlePrev());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90"
      role="dialog"
      aria-modal="true"
      aria-label={current.title[lang]}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#131a26] border border-[#232f45] rounded-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#232f45]">
          <div className="text-sm font-bold text-white truncate">{current.title[lang]}</div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#1e293d] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative flex-1 bg-[#0b0f17] flex items-center justify-center p-3 overflow-hidden">
          <img
            src={current.url}
            alt={current.alt[lang]}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain rounded-lg"
          />

          <button
            type="button"
            onClick={isRtl ? handlePrev : handleNext}
            aria-label={isRtl ? 'السابقة' : 'Next'}
            className="absolute right-3 p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-black/75 hover:bg-emerald-500 hover:text-slate-950 text-white cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={isRtl ? handleNext : handlePrev}
            aria-label={isRtl ? 'التالية' : 'Previous'}
            className="absolute left-3 p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-black/75 hover:bg-emerald-500 hover:text-slate-950 text-white cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-t border-[#232f45] flex items-center justify-between gap-3 text-xs text-slate-300">
          <span>{current.caption[lang]}</span>
          <span dir="ltr" className="font-mono tabular-nums text-emerald-400 shrink-0">
            {index + 1} / {total}
          </span>
        </div>
      </div>
    </div>
  );
};
