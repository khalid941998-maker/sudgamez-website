import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Trophy, Globe, Mail } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';

export const Sponsors: React.FC = () => {
  const opportunities = [
    {
      icon: Megaphone,
      title: 'حضور علامتكم داخل الألعاب',
      description: 'دمج بصري أنيق لهوية شركتكم داخل ساحات اللعب وتجارب التحدي بما يخدم تجربة اللاعب.',
    },
    {
      icon: Trophy,
      title: 'رعاية المسابقات والبطولات',
      description: 'رعاية التحديات والمواسم التنافسية وتقديم جوائز باسم علامتكم التجارية لجمهور اللاعبين.',
    },
    {
      icon: Globe,
      title: 'الظهور على الموقع والمنصات الرقمية',
      description: 'إبراز الشركاء والرعاة الرسميين على موقع SUDGAMEZ ومنصاتنا الاجتماعية عند النشر.',
    },
  ];

  const sponsorMailto = `mailto:${STUDIO_DETAILS.email}?subject=${encodeURIComponent(
    'استفسار عن فرص الرعاية والإعلانات - SUDGAMEZ'
  )}&body=${encodeURIComponent(
    'مرحباً فريق SUDGAMEZ،\n\nنرغب في الاستفسار عن فرص الرعاية والتعاون التجاري داخل ألعابكم وعلى منصاتكم الرقمية.\n\nاسم الشركة / المؤسسة:\nجهة التواصل:'
  )}`;

  return (
    <section id="sponsors" className="relative py-20 sm:py-28 lg:py-32 bg-[#050a14] overflow-hidden">
      {/* إضاءة ذهبية خفيفة في الخلفية */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[420px] h-[420px] bg-amber-400/8 blur-[120px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[2.25rem] bg-gradient-to-br from-[#0e1b33] via-[#0a1426] to-[#070d18] border border-amber-400/30 p-6 sm:p-10 lg:p-14 shadow-[0_28px_70px_-14px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* شريط زخرفي علوي */}
          <div className="absolute top-0 inset-x-0 h-1.5 grid grid-cols-3" aria-hidden="true">
            <div className="bg-emerald-500" />
            <div className="bg-amber-400" />
            <div className="bg-red-600" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* العرض التجاري للرعاة */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <div className="text-xs sm:text-sm font-bold text-amber-400 tracking-wide">
                  الرعاية والإعلانات
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  {STUDIO_DETAILS.sponsorsTitle}
                </h2>
              </div>

              <div className="space-y-3.5 text-base sm:text-lg text-slate-200 leading-[1.8] font-body">
                {STUDIO_DETAILS.sponsorsParagraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'font-display font-bold text-amber-300 text-lg sm:text-xl' : ''}>
                    {p}
                  </p>
                ))}
              </div>

              <div className="pt-3">
                <a
                  href={sponsorMailto}
                  className="btn-game-gold w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg inline-flex items-center justify-center gap-3"
                >
                  <Mail className="w-5 h-5" />
                  <span>استفسر عن فرص الرعاية</span>
                </a>
              </div>
            </div>

            {/* مسارات الرعاية بأسلوب قوائم متدرجة تفاعلية */}
            <div className="lg:col-span-6 divide-y divide-slate-800/90 border-t border-b border-slate-800/90">
              {opportunities.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-5 sm:py-6 flex items-start gap-4 sm:gap-5 group transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#070e1c] border border-amber-400/30 group-hover:border-amber-400 text-amber-400 flex items-center justify-center shrink-0 shadow-md transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-white group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
