import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Mail, ChevronDown, ArrowDownLeft, ArrowDownRight } from 'lucide-react';
import { STUDIO_DETAILS, BILLI_GAME, FARRAR_GAME, KHARTOUM_GAME } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { GlassMarble, MeroiticPyramidBackdrop } from './Decorations';

export const Hero: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 bg-meroitic-canvas"
    >
      {/* خلفية الأهرامات المروية والدوائر الرملية */}
      <MeroiticPyramidBackdrop className="absolute inset-x-0 bottom-0 w-full h-[360px] sm:h-[440px] opacity-70 pointer-events-none" />

      {/* كرات زجاجية عائمة تضيف عمقاً وأجواء ألعاب */}
      <div className="hidden md:block absolute top-16 left-[8%] pointer-events-none animate-float-slow opacity-85">
        <GlassMarble variant="nile" size={44} />
      </div>
      <div className="hidden md:block absolute bottom-24 right-[6%] pointer-events-none animate-float-reverse opacity-80">
        <GlassMarble variant="emerald" size={36} />
      </div>
      <div className="hidden lg:block absolute top-28 right-[42%] pointer-events-none animate-float-slow opacity-70">
        <GlassMarble variant="gold" size={26} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* العمود النصي التعبيري */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-7 space-y-6 text-center order-2 lg:order-1 ${
              isRtl ? 'lg:text-right' : 'lg:text-left'
            }`}
          >
            {/* شريط الهوية التعريفي */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm sm:text-base">
              <span
                dir="ltr"
                className="font-display font-black tracking-widest text-amber-400"
              >
                {STUDIO_DETAILS.brandName}
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-200 font-semibold">
                {STUDIO_DETAILS.descriptor[lang]}
              </span>
            </div>

            {/* العنوان الضخم المعبر */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.1rem] font-black tracking-tight leading-[1.16] text-balance drop-shadow-[0_6px_28px_rgba(245,184,46,0.18)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-200 via-amber-400 to-yellow-500">
                {STUDIO_DETAILS.heroHeadline[lang]}
              </span>
            </h1>

            {/* خط زخرفي ثلاثي الألوان يعكس الهوية السودانية */}
            <div className="flex items-center justify-center lg:justify-start gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-12 rounded-full bg-emerald-500" />
              <span className="h-1.5 w-20 rounded-full bg-amber-400" />
              <span className="h-1.5 w-8 rounded-full bg-red-600" />
            </div>

            {/* النص التعريفي */}
            <p className="text-base sm:text-xl text-slate-200/95 max-w-2xl mx-auto lg:mx-0 leading-[1.8] font-body">
              {STUDIO_DETAILS.heroIntro[lang]}
            </p>

            {/* أزرار واجهة الألعاب ثلاثية الأبعاد */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#our-game"
                className="btn-game-gold w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg flex items-center justify-center gap-3"
              >
                <Gamepad2 className="w-5 h-5 shrink-0" />
                <span>{lang === 'ar' ? 'اكتشف ألعابنا' : 'Explore Our Games'}</span>
              </a>

              <a
                href="#contact"
                className="btn-game-navy w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-2xl text-white border border-amber-400/25 hover:border-amber-400/60 font-display font-bold text-base sm:text-lg flex items-center justify-center gap-3"
              >
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <span>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
              </a>
            </div>
          </motion.div>

          {/* العمود البصري: منصة الشعار ثلاثية الأبعاد + بطاقتا BILLI و FARRAR */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center gap-4"
          >
            <div className="relative w-full max-w-[310px] sm:max-w-[350px] aspect-square flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-500/20 via-amber-400/25 to-red-600/20 blur-2xl"
              />

              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-amber-400/30 animate-orbit-slow"
              />
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full border border-sky-400/15"
              />

              <div className="absolute -top-2 right-6 animate-float-slow z-20">
                <GlassMarble variant="gold" size={38} />
              </div>
              <div className="absolute bottom-6 -left-2 animate-float-reverse z-20">
                <GlassMarble variant="ruby" size={34} />
              </div>

              <div className="relative z-10 w-[78%] aspect-square rounded-[2rem] p-2 bg-gradient-to-b from-amber-300/60 via-amber-500/30 to-slate-900 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]">
                <div className="w-full h-full rounded-[1.6rem] overflow-hidden bg-[#060d19] border border-amber-400/25 p-2.5 flex items-center justify-center">
                  <img
                    src={STUDIO_DETAILS.logoUrl}
                    alt={
                      lang === 'ar'
                        ? 'أيقونة وهوية استوديو SUDGAMEZ الرسمية'
                        : 'SUDGAMEZ Studio official emblem'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-2xl"
                  />
                </div>
              </div>
            </div>

            {/* روابط فورية لألعاب الاستوديو الثلاث */}
            <div className="w-full max-w-[520px] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href="#billi"
                className="group flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-[#0c172b]/90 hover:bg-[#122240] border border-sky-400/25 hover:border-amber-400/60 shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={BILLI_GAME.iconUrl}
                  alt={lang === 'ar' ? 'أيقونة لعبة BILLI' : 'BILLI game icon'}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-contain bg-white p-0.5 shrink-0 shadow-md"
                />
                <div className={`min-w-0 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div className="text-[10px] font-bold text-sky-400">
                    v{BILLI_GAME.version}
                  </div>
                  <div className="font-display font-extrabold text-xs text-white group-hover:text-amber-300 transition-colors truncate">
                    {BILLI_GAME.shortTitle}
                  </div>
                </div>
                <ArrowIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 transition-colors shrink-0" />
              </a>

              <a
                href="#farrar"
                className="group flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-[#130e18]/90 hover:bg-[#1d1422] border border-orange-400/30 hover:border-orange-400/70 shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={FARRAR_GAME.iconUrl}
                  alt={lang === 'ar' ? 'أيقونة لعبة فِرّار' : 'FARRAR game icon'}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-contain bg-[#120b08] p-0.5 shrink-0 shadow-md"
                />
                <div className={`min-w-0 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div className="text-[10px] font-bold text-orange-400">
                    v{FARRAR_GAME.version}
                  </div>
                  <div className="font-display font-extrabold text-xs text-white group-hover:text-orange-300 transition-colors truncate">
                    {lang === 'ar' ? FARRAR_GAME.arabicName : FARRAR_GAME.shortTitle}
                  </div>
                </div>
                <ArrowIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-400 transition-colors shrink-0" />
              </a>

              <a
                href="#khartoum"
                className="group flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-[#07161a]/90 hover:bg-[#0d2228] border border-emerald-400/30 hover:border-emerald-400/70 shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={KHARTOUM_GAME.iconUrl}
                  alt={lang === 'ar' ? 'أيقونة لعبة الخرطوم' : 'Khartoum game icon'}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-contain bg-[#071419] p-0.5 shrink-0 shadow-md"
                />
                <div className={`min-w-0 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div className="text-[10px] font-bold text-emerald-400">
                    v{KHARTOUM_GAME.version}
                  </div>
                  <div className="font-display font-extrabold text-xs text-white group-hover:text-emerald-300 transition-colors truncate">
                    {lang === 'ar' ? 'الخرطوم' : KHARTOUM_GAME.shortTitle}
                  </div>
                </div>
                <ArrowIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* مؤشر تمرير لطيف للأسفل */}
        <div className="hidden sm:flex justify-center mt-12">
          <a
            href="#our-game"
            aria-label={lang === 'ar' ? 'الانتقال إلى قسم الألعاب' : 'Scroll to Our Games'}
            className="p-2 text-slate-400 hover:text-amber-400 transition-colors animate-bounce"
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};
