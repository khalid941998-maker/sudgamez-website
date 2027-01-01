import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AppId, STUDIO_DETAILS } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onSelectApp: (appId: AppId | null) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectApp }) => {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-[#232f45] bg-[#090d14] text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <div>{STUDIO_DETAILS.copyright[lang]}</div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onSelectApp(null)}
            className="hover:text-white cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'المتجر' : 'Store'}
          </button>
          <button
            type="button"
            onClick={() => onSelectApp('roshetta')}
            className="hover:text-cyan-400 cursor-pointer transition-colors"
          >
            على السريع
          </button>
          <button
            type="button"
            onClick={() => onSelectApp('khartoum')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'الخرطوم' : 'Khartoum'}
          </button>
          <button
            type="button"
            onClick={() => onSelectApp('farrar')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            {lang === 'ar' ? 'فِرّار' : 'FARRAR'}
          </button>
          <button
            type="button"
            onClick={() => onSelectApp('billi')}
            className="hover:text-white cursor-pointer transition-colors"
          >
            BILLI
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 hover:text-emerald-400 cursor-pointer transition-colors"
          >
            <span>{lang === 'ar' ? 'الأعلى' : 'Top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
