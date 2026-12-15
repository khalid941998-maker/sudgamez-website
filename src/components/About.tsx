import React from 'react';
import { motion } from 'motion/react';
import { STUDIO_DETAILS } from '../data/content';
import { GlassMarble, SudaneseGeometricDivider } from './Decorations';

export const About: React.FC = () => {
  const editorialPrinciples = [
    {
      num: '٠١',
      title: 'روح وهوية سودانية أصيلة',
      description: 'نستلهم أفكارنا من الألعاب الشعبية والثقافة السودانية لنقدم تجارب قريبة من قلب اللاعب.',
      accent: 'text-emerald-400',
    },
    {
      num: '٠٢',
      title: 'خفة وسرعة على هواتف Android',
      description: 'نطوّر ألعابنا بعناية لتعمل بأعلى سلاسة على مختلف هواتف Android وبأقل استهلاك للبيانات.',
      accent: 'text-amber-400',
    },
    {
      num: '٠٣',
      title: 'إبداع يتجاوز الحدود',
      description: 'نركّز على متعة اللعب الحقيقية، الفيزياء المتقنة، والتفاصيل التي ترفع مستوى اللعبة السودانية.',
      accent: 'text-sky-400',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32 bg-[#050a14] overflow-hidden">
      <SudaneseGeometricDivider className="mb-14 sm:mb-18" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* العمود التحريري النصي */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-bold text-amber-400 tracking-wide">
                عن الاستوديو
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
                {STUDIO_DETAILS.aboutTitle}
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-xl text-slate-200 leading-[1.85] font-body">
              {STUDIO_DETAILS.aboutParagraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* قائمة تحريرية مرقمة بدون صناديق مكررة */}
            <div className="pt-2 divide-y divide-amber-400/15 border-t border-b border-amber-400/15">
              {editorialPrinciples.map((item) => (
                <div
                  key={item.num}
                  className="py-4 sm:py-5 flex items-start gap-4 sm:gap-6 group"
                >
                  <span
                    className={`font-display font-black text-2xl sm:text-3xl leading-none shrink-0 pt-0.5 ${item.accent}`}
                  >
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* التكوين الفني الجانبي للهوية السودانية */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] py-8 px-6 rounded-[2.5rem] bg-gradient-to-b from-[#0e1b33] to-[#070f1e] border border-amber-400/25 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.85)] text-center space-y-6">
              {/* كرة زجاجية زخرفية */}
              <div className="absolute -top-4 -left-3 animate-float-slow pointer-events-none">
                <GlassMarble variant="emerald" size={40} />
              </div>
              <div className="absolute -bottom-3 -right-3 animate-float-reverse pointer-events-none">
                <GlassMarble variant="gold" size={34} />
              </div>

              {/* شعار SUDGAMEZ داخل إطار معين هندسي */}
              <div className="relative mx-auto w-44 h-44 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rotate-45 rounded-3xl border border-amber-400/35 bg-amber-400/5"
                />
                <img
                  src={STUDIO_DETAILS.logoUrl}
                  alt="شعار استوديو SUDGAMEZ الرسمي"
                  className="relative z-10 w-36 h-36 rounded-3xl object-contain bg-[#060d19] border border-amber-400/40 p-1.5 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1.5">
                <div dir="ltr" className="font-display font-black text-3xl text-white tracking-wider">
                  {STUDIO_DETAILS.brandName}
                </div>
                <div className="text-sm text-amber-300 font-semibold">
                  {STUDIO_DETAILS.descriptor}
                </div>
              </div>

              {/* شريط ثلاثي الألوان المستوحى من الهوية السودانية */}
              <div className="flex items-center justify-center gap-2 pt-2" aria-hidden="true">
                <span className="h-1.5 w-10 rounded-full bg-emerald-500" />
                <span className="h-1.5 w-16 rounded-full bg-amber-400" />
                <span className="h-1.5 w-10 rounded-full bg-red-600" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
