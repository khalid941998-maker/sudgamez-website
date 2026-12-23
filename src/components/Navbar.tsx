import React, { useState } from 'react';
import { Menu, X, Gamepad2, Globe } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLanguage } = useLanguage();

  const navLinks =
    lang === 'ar'
      ? [
          { label: 'الرئيسية', href: '#hero' },
          { label: 'ألعابنا', href: '#our-game' },
          { label: 'بِلّي', href: '#billi' },
          { label: 'فِرّار', href: '#farrar' },
          { label: 'الخرطوم', href: '#khartoum' },
          { label: 'عن الاستوديو', href: '#about' },
          { label: 'تواصل معنا', href: '#contact' },
        ]
      : [
          { label: 'Home', href: '#hero' },
          { label: 'Games', href: '#our-game' },
          { label: 'BILLI', href: '#billi' },
          { label: 'FARRAR', href: '#farrar' },
          { label: 'Khartoum', href: '#khartoum' },
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact' },
        ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050a14]/90 backdrop-blur-md border-b border-amber-400/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
          >
            <div className="relative p-0.5 rounded-xl bg-gradient-to-tr from-emerald-500/50 via-amber-400/70 to-red-500/50 shadow-md transition-transform duration-200 group-hover:scale-105">
              <img
                src={STUDIO_DETAILS.logoUrl}
                alt={lang === 'ar' ? 'شعار SUDGAMEZ الرسمي' : 'SUDGAMEZ official logo'}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-[10px] object-contain bg-[#08101e]"
              />
            </div>
            <span
              dir="ltr"
              className="font-display font-black text-xl tracking-wider text-white whitespace-nowrap shrink-0 group-hover:text-amber-400 transition-colors"
            >
              {STUDIO_DETAILS.brandName}
            </span>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 hover:underline decoration-amber-400/70 underline-offset-8 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions: Language Switcher + CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-[#0c172b] hover:bg-[#132442] border border-amber-400/25 hover:border-amber-400/60 text-xs font-display font-bold text-slate-100 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
            </button>

            <a
              href="#our-game"
              className="hidden sm:inline-flex btn-game-gold px-5 py-2 rounded-xl text-slate-950 font-display font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0 items-center gap-2"
            >
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>{lang === 'ar' ? 'ألعابنا' : 'Our Games'}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-100 hover:text-amber-400 rounded-xl bg-[#0c172b] border border-amber-400/25 transition-colors cursor-pointer"
              aria-label={
                mobileMenuOpen
                  ? lang === 'ar'
                    ? 'إغلاق القائمة'
                    : 'Close menu'
                  : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-amber-400/20 bg-[#081121] px-4 py-4 space-y-3 shadow-2xl">
          <nav
            className="grid grid-cols-2 gap-2.5"
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-3.5 py-3 min-h-[44px] flex items-center rounded-xl text-sm font-semibold text-slate-200 hover:text-amber-400 bg-[#0e1b33] border border-slate-800 hover:border-amber-400/40 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#our-game"
            onClick={handleNavClick}
            className="btn-game-gold w-full py-3 px-4 min-h-[48px] rounded-xl text-slate-950 font-display font-extrabold text-sm flex items-center justify-center gap-2"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>{lang === 'ar' ? 'اكتشف ألعابنا' : 'Explore Our Games'}</span>
          </a>
        </div>
      )}
    </header>
  );
};
