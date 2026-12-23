import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { STUDIO_DETAILS, getSafeHttpsUrl } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSocials = STUDIO_DETAILS.socialChannels
    .map((ch) => ({ ...ch, safeUrl: getSafeHttpsUrl(ch.url) }))
    .filter((ch) => Boolean(ch.safeUrl));

  return (
    <footer className="bg-[#040810] border-t border-amber-400/20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* هوية الاستوديو */}
          <div className="flex items-center gap-3.5">
            <img
              src={STUDIO_DETAILS.logoUrl}
              alt={lang === 'ar' ? 'شعار SUDGAMEZ الرسمي' : 'SUDGAMEZ official logo'}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-contain bg-[#08101e] border border-amber-400/35 p-0.5 shrink-0"
            />
            <div>
              <div
                dir="ltr"
                className={`font-display font-black text-xl text-white tracking-wider ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {STUDIO_DETAILS.brandName}
              </div>
              <p className="text-xs sm:text-sm text-slate-300">
                {STUDIO_DETAILS.descriptor[lang]}
              </p>
            </div>
          </div>

          {/* روابط التنقل السريعة */}
          <nav
            aria-label={lang === 'ar' ? 'روابط التذييل' : 'Footer navigation'}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium"
          >
            <a href="#hero" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </a>
            <a href="#our-game" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'ألعابنا' : 'Our Games'}
            </a>
            <a href="#billi" className="hover:text-amber-400 transition-colors">
              BILLI
            </a>
            <a href="#farrar" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'فِرّار (FARRAR)' : 'FARRAR'}
            </a>
            <a href="#khartoum" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'الخرطوم' : 'Khartoum'}
            </a>
            <a href="#about" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'عن الاستوديو' : 'About'}
            </a>
            <a href="#sponsors" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'الرعاية' : 'Sponsors'}
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
            </a>
          </nav>

          {/* الروابط الاجتماعية المتاحة */}
          {activeSocials.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {activeSocials.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0a1324] hover:bg-[#11203b] border border-slate-800 hover:border-amber-400/50 text-xs font-medium text-slate-300 hover:text-amber-300 transition-colors"
                >
                  <span>{ch.name}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* حقوق النشر والعودة للأعلى */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>{STUDIO_DETAILS.copyright[lang]}</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors py-2 px-3.5 rounded-xl bg-[#0a1324] border border-slate-800 hover:border-amber-400/40 cursor-pointer"
          >
            <span>{lang === 'ar' ? 'العودة للأعلى' : 'Back to Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
