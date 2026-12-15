import React from 'react';
import { ArrowUp } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040810] border-t border-amber-400/20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* هوية الاستوديو */}
          <div className="flex items-center gap-3.5">
            <img
              src={STUDIO_DETAILS.logoUrl}
              alt="شعار SUDGAMEZ الرسمي"
              className="w-12 h-12 rounded-xl object-contain bg-[#08101e] border border-amber-400/35 p-0.5 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <div dir="ltr" className="font-display font-black text-xl text-white text-right tracking-wider">
                {STUDIO_DETAILS.brandName}
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                {STUDIO_DETAILS.descriptor}
              </p>
            </div>
          </div>

          {/* روابط سريعة */}
          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm font-medium">
            <a href="#hero" className="hover:text-amber-400 transition-colors">
              الرئيسية
            </a>
            <a href="#our-game" className="hover:text-amber-400 transition-colors">
              BILLI
            </a>
            <a href="#about" className="hover:text-amber-400 transition-colors">
              عن الاستوديو
            </a>
            <a href="#sponsors" className="hover:text-amber-400 transition-colors">
              الرعاية
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">
              تواصل معنا
            </a>
          </nav>
        </div>

        {/* حقوق النشر والعودة للأعلى */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>{STUDIO_DETAILS.copyright}</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors py-2 px-3.5 rounded-xl bg-[#0a1324] border border-slate-800 hover:border-amber-400/40 cursor-pointer"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
