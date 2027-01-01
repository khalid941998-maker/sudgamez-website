import React from 'react';
import { Globe } from 'lucide-react';
import { AppId, STUDIO_DETAILS } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeAppId: AppId | null;
  onSelectApp: (appId: AppId | null) => void;
  onNavigateSection: (sectionId: 'medical-apps' | 'games' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeAppId,
  onSelectApp,
  onNavigateSection,
}) => {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0f17]/95 backdrop-blur-sm border-b border-[#232f45]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectApp(null)}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
        >
          <img
            src={STUDIO_DETAILS.logoUrl}
            alt="SUDGAMEZ"
            width={30}
            height={30}
            referrerPolicy="no-referrer"
            className="w-7.5 h-7.5 rounded-lg object-cover bg-[#131a26] shrink-0"
          />
          <span
            dir="ltr"
            className="font-bold text-base tracking-wide text-white whitespace-nowrap shrink-0"
          >
            {STUDIO_DETAILS.brandName}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden sm:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onSelectApp(null)}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeAppId === null
                ? 'text-emerald-400 underline underline-offset-8 decoration-2'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'الرئيسية' : 'Store'}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('medical-apps')}
            className="py-1 text-slate-300 hover:text-cyan-400 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'تطبيقات طبية' : 'Medical Apps'}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('games')}
            className="py-1 text-slate-300 hover:text-emerald-400 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'الألعاب' : 'Games'}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="py-1 text-slate-300 hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'تواصل' : 'Contact'}
          </button>
        </nav>

        {/* Zone 3: Single language action */}
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#131a26] hover:bg-[#1b2537] border border-[#232f45] text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
        </button>
      </div>
    </header>
  );
};
