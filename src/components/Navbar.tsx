import React from 'react';
import { Globe } from 'lucide-react';
import { GameId, STUDIO_DETAILS } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeGameId: GameId | null;
  onSelectGame: (gameId: GameId | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeGameId, onSelectGame }) => {
  const { lang, toggleLanguage } = useLanguage();

  const items: { label: string; id: GameId | null }[] =
    lang === 'ar'
      ? [
          { label: 'المتجر', id: null },
          { label: 'الخرطوم', id: 'khartoum' },
          { label: 'فِرّار', id: 'farrar' },
          { label: 'BILLI', id: 'billi' },
        ]
      : [
          { label: 'Store', id: null },
          { label: 'Khartoum', id: 'khartoum' },
          { label: 'FARRAR', id: 'farrar' },
          { label: 'BILLI', id: 'billi' },
        ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0f17]/95 backdrop-blur-sm border-b border-[#232f45]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectGame(null)}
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
          <span dir="ltr" className="font-bold text-base tracking-wide text-white whitespace-nowrap shrink-0">
            {STUDIO_DETAILS.brandName}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden sm:flex items-center gap-6 text-sm font-medium"
        >
          {items.map((item) => {
            const isActive = activeGameId === item.id;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectGame(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-emerald-400 underline underline-offset-8 decoration-2'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              if (activeGameId !== null) {
                e.preventDefault();
                onSelectGame(null);
                requestAnimationFrame(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                });
              }
            }}
            className="py-1 text-slate-300 hover:text-white whitespace-nowrap shrink-0 transition-colors"
          >
            {lang === 'ar' ? 'تواصل' : 'Contact'}
          </a>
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
