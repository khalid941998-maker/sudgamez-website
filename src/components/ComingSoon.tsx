import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { GlassMarble, MeroiticPyramidBackdrop } from './Decorations';

export const ComingSoon: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="coming-soon"
      className="relative py-20 sm:py-28 bg-[#070f1e] border-t border-b border-amber-400/15 overflow-hidden"
    >
      <MeroiticPyramidBackdrop className="absolute inset-x-0 bottom-0 w-full h-[280px] opacity-45 pointer-events-none" />

      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] bg-amber-400/10 blur-[110px] pointer-events-none rounded-full"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative text-center space-y-6 py-8 sm:py-12"
        >
          <div className="relative mx-auto w-28 h-28 flex items-center justify-center mb-4">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-dashed border-amber-400/40 animate-orbit-slow"
            />
            <div
              aria-hidden="true"
              className="absolute inset-3 rotate-45 rounded-2xl bg-gradient-to-br from-amber-400/20 to-sky-500/10 border border-amber-400/45 shadow-[0_0_30px_rgba(245,184,46,0.2)]"
            />
            <span className="relative font-display font-black text-4xl text-amber-300 select-none">
              {lang === 'ar' ? '؟' : '?'}
            </span>

            <div className="hidden sm:block absolute -top-2 -right-8 animate-float-slow pointer-events-none">
              <GlassMarble variant="nile" size={28} />
            </div>
            <div className="hidden sm:block absolute -bottom-2 -left-8 animate-float-reverse pointer-events-none">
              <GlassMarble variant="ruby" size={26} />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400">
            <Sparkles className="w-4 h-4" />
            <span>{STUDIO_DETAILS.comingSoonKicker[lang]}</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            {STUDIO_DETAILS.comingSoonTitle[lang]}
          </h2>

          <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-[1.85] font-body">
            {STUDIO_DETAILS.comingSoonText[lang]}
          </p>

          <div className="pt-3 flex justify-center">
            <a
              href="#contact"
              className="btn-game-navy min-h-[50px] px-8 py-3 rounded-2xl text-amber-300 hover:text-amber-200 border border-amber-400/35 hover:border-amber-400/70 font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5"
            >
              <span>{lang === 'ar' ? 'تابعنا وتواصل معنا' : 'Follow & Connect With Us'}</span>
              <ArrowIcon className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
