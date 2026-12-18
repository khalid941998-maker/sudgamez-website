import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  Smartphone,
  Maximize2,
  X,
  ChevronRight,
  ChevronLeft,
  Gamepad2,
  Share2,
  Package,
} from 'lucide-react';
import { BILLI_GAME, getSafeHttpsUrl } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { GlassMarble, SudaneseGeometricDivider } from './Decorations';

interface OurGameProps {
  onOpenApkModal: () => void;
}

export const OurGame: React.FC<OurGameProps> = ({ onOpenApkModal }) => {
  const { lang, isRtl } = useLanguage();
  const [selectedShotIdx, setSelectedShotIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const safeApkUrl = getSafeHttpsUrl(BILLI_GAME.apkDownloadUrl);
  const safeFacebookUrl = getSafeHttpsUrl(BILLI_GAME.facebookUrl);

  const secondaryShotIdx = (selectedShotIdx + 1) % BILLI_GAME.screenshots.length;

  const handleNext = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % BILLI_GAME.screenshots.length);
  };

  const handlePrev = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + BILLI_GAME.screenshots.length) % BILLI_GAME.screenshots.length);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        if (isRtl) handlePrev();
        else handleNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) handleNext();
        else handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="billi"
      className="relative py-20 sm:py-28 lg:py-32 bg-billi-arena overflow-hidden"
    >
      <SudaneseGeometricDivider className="mb-12 sm:mb-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* المسرح الرئيسي لعرض لعبة BILLI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* العمود النصي: العنوان، القصة، أوضاع اللعب، وزر التحميل البارز */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-6 space-y-7 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            {/* أيقونة اللعبة الرسمية والعنوان */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="relative shrink-0 self-start">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-3xl bg-sky-500/25 blur-xl"
                />
                <img
                  src={BILLI_GAME.iconUrl}
                  alt={
                    lang === 'ar'
                      ? 'أيقونة لعبة BILLI الرسمية'
                      : 'BILLI – Sudanese Marble Duel official game icon'
                  }
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-contain bg-white p-1 border-2 border-amber-400/70 shadow-[0_14px_30px_rgba(14,165,233,0.28)]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="text-xs sm:text-sm font-bold text-amber-400 tracking-wide">
                  {lang === 'ar'
                    ? 'إصدارنا الأول · لعبة سودانية أصيلة'
                    : 'Debut Release · Authentic Sudanese Marble Game'}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-white leading-[1.18] tracking-tight">
                  <span className="text-sky-400">BILLI</span>{' '}
                  <span className="text-amber-400">–</span>{' '}
                  <span>{BILLI_GAME.subtitle[lang]}</span>
                </h2>
              </div>
            </div>

            {/* الوصف الكامل */}
            <div
              className={`space-y-3.5 text-base sm:text-lg text-slate-200 leading-[1.85] font-body ${
                isRtl
                  ? 'border-r-2 border-amber-400/50 pr-4 sm:pr-5'
                  : 'border-l-2 border-amber-400/50 pl-4 sm:pl-5'
              }`}
            >
              {BILLI_GAME.descriptionParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-display font-extrabold text-amber-300 text-lg sm:text-xl'
                      : ''
                  }
                >
                  {paragraph[lang]}
                </p>
              ))}
            </div>

            {/* مستعرض أوضاع اللعب التفاعلي داخل BILLI */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                <Gamepad2 className="w-4 h-4 text-amber-400" />
                <span>{lang === 'ar' ? 'أوضاع اللعب داخل BILLI' : 'Game Modes in BILLI'}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {BILLI_GAME.modesFromGame.map((mode, idx) => {
                  const isActive = activeModeIdx === idx;
                  return (
                    <button
                      key={mode.name.en}
                      type="button"
                      onClick={() => setActiveModeIdx(idx)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-xl font-display font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                        isActive
                          ? 'bg-sky-500 text-slate-950 shadow-[0_4px_0_#0369a1] -translate-y-0.5'
                          : 'bg-[#0d192e] text-slate-300 hover:text-white border border-slate-700/80 hover:border-sky-400/50'
                      }`}
                    >
                      {mode.name[lang]}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-slate-300 bg-[#081121]/85 border border-slate-800/90 rounded-xl px-4 py-3 leading-relaxed">
                {BILLI_GAME.modesFromGame[activeModeIdx].detail[lang]}
              </p>
            </div>

            {/* زر التحميل الرئيسي البارز */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {safeApkUrl ? (
                  <a
                    href={safeApkUrl}
                    download={BILLI_GAME.apkFileName}
                    rel="noopener noreferrer"
                    className="btn-game-gold min-h-[56px] px-8 py-4 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg flex items-center justify-center gap-3"
                  >
                    <Download className="w-5 h-5 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `حمّل Android APK (إصدار ${BILLI_GAME.version})`
                        : `Download Android APK (v${BILLI_GAME.version})`}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenApkModal}
                    className="btn-game-gold min-h-[56px] px-8 py-4 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <Download className="w-5 h-5 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `حمّل Android APK (إصدار ${BILLI_GAME.version})`
                        : `Download Android APK (v${BILLI_GAME.version})`}
                    </span>
                  </button>
                )}

                {safeFacebookUrl && (
                  <a
                    href={safeFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-game-navy min-h-[56px] px-6 py-4 rounded-2xl text-white border border-sky-400/35 hover:border-sky-400/70 font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2.5"
                  >
                    <Share2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>
                      {lang === 'ar' ? 'صفحة BILLI على فيسبوك' : 'BILLI on Facebook'}
                    </span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? `متوافقة مع هواتف ${BILLI_GAME.platform}`
                      : `Built for ${BILLI_GAME.platform} phones`}
                  </span>
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Android APK · v{BILLI_GAME.version}</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* العمود البصري: منصة عرض لقطة الشاشة الحقيقية الضخمة بعمق ثلاثي الأبعاد */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col items-center"
          >
            {/* المسرح الدائري المحيط باللقطة */}
            <div className="relative w-full max-w-[440px] flex items-center justify-center py-4 sm:py-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500/20 via-amber-400/20 to-emerald-500/15 blur-3xl pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="absolute w-[90%] aspect-square rounded-full border border-amber-400/20 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute w-[104%] aspect-square rounded-full border border-dashed border-sky-400/15 animate-orbit-slow pointer-events-none"
              />

              {/* كرات البِلّي الزجاجية الطافية حول الشاشة */}
              <div className="absolute -top-1 right-3 sm:right-6 z-30 animate-float-slow pointer-events-none">
                <GlassMarble variant="nile" size={46} />
              </div>
              <div className="absolute top-1/3 -left-2 sm:-left-4 z-30 animate-float-reverse pointer-events-none">
                <GlassMarble variant="gold" size={42} />
              </div>
              <div className="absolute bottom-14 -right-2 sm:right-0 z-30 animate-float-reverse pointer-events-none">
                <GlassMarble variant="emerald" size={36} />
              </div>
              <div className="hidden sm:block absolute -bottom-2 left-10 z-30 animate-float-slow pointer-events-none">
                <GlassMarble variant="ruby" size={32} />
              </div>

              {/* لقطة شاشة ثانوية خلفية */}
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute top-12 w-[58%] rounded-[2rem] p-1.5 bg-slate-900/90 border border-slate-700/70 shadow-2xl opacity-65 pointer-events-none transition-all duration-300 ${
                  isRtl ? 'left-2 md:left-0 -rotate-6' : 'right-2 md:right-0 rotate-6'
                }`}
              >
                <img
                  src={BILLI_GAME.screenshots[secondaryShotIdx].url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[9/19] object-cover object-top rounded-[1.6rem]"
                />
              </div>

              {/* إطار الهاتف الرئيسي البارز */}
              <div className="relative z-20 w-[78%] sm:w-[68%] group">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(selectedShotIdx)}
                  className="w-full block rounded-[2.4rem] p-2.5 bg-gradient-to-b from-amber-300/70 via-slate-700 to-slate-900 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                  aria-label={
                    lang === 'ar'
                      ? `تكبير لقطة الشاشة: ${BILLI_GAME.screenshots[selectedShotIdx].title.ar}`
                      : `Zoom screenshot: ${BILLI_GAME.screenshots[selectedShotIdx].title.en}`
                  }
                >
                  <div className="relative rounded-[1.9rem] overflow-hidden bg-[#050912] border border-slate-800">
                    <img
                      src={BILLI_GAME.screenshots[selectedShotIdx].url}
                      alt={BILLI_GAME.screenshots[selectedShotIdx].alt[lang]}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[540px] object-contain bg-[#060b14] transition-transform duration-500 group-hover:scale-[1.02]"
                    />

                    <span
                      className={`absolute top-4 ${
                        isRtl ? 'left-4' : 'right-4'
                      } p-2.5 rounded-xl bg-black/75 text-white border border-white/15 opacity-85 group-hover:opacity-100 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all shadow-lg`}
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* شريط التبديل بين لقطات اللعبة الحقيقية */}
            <div className="mt-4 w-full max-w-[440px] space-y-2.5">
              <div className="grid grid-cols-3 gap-2.5">
                {BILLI_GAME.screenshots.map((shot, idx) => {
                  const isSelected = idx === selectedShotIdx;
                  return (
                    <button
                      key={shot.url}
                      type="button"
                      onClick={() => setSelectedShotIdx(idx)}
                      className={`p-2 rounded-2xl border transition-all flex items-center gap-2 cursor-pointer ${
                        isRtl ? 'text-right' : 'text-left'
                      } ${
                        isSelected
                          ? 'bg-[#10203a] border-amber-400 shadow-lg shadow-amber-500/15'
                          : 'bg-[#081121]/85 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={shot.url}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-9 h-12 rounded-lg object-cover object-top shrink-0 border border-slate-700"
                      />
                      <span
                        className={`text-[11px] sm:text-xs font-display font-bold leading-snug line-clamp-2 ${
                          isSelected ? 'text-amber-300' : 'text-slate-300'
                        }`}
                      >
                        {shot.shortLabel[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-center text-xs text-slate-400">
                <span className="text-amber-300 font-semibold">
                  {BILLI_GAME.screenshots[selectedShotIdx].title[lang]}
                </span>
                <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                <span>
                  {lang === 'ar' ? 'اضغط على الشاشة للتكبير' : 'Click screenshot to enlarge'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* عارض الصور بالحجم الكامل (Lightbox) */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'عرض صورة لعبة BILLI' : 'BILLI screenshot viewer'}
        >
          <div className="relative w-full max-w-2xl bg-[#0c172b] border border-amber-400/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#070f1d]">
              <div className="text-xs sm:text-sm font-display font-bold text-white truncate">
                {BILLI_GAME.screenshots[lightboxIdx].title[lang]}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label={lang === 'ar' ? 'إغلاق العرض' : 'Close viewer'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 bg-[#04080f] flex items-center justify-center p-3 overflow-hidden">
              <img
                src={BILLI_GAME.screenshots[lightboxIdx].url}
                alt={BILLI_GAME.screenshots[lightboxIdx].alt[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-xl"
              />

              <button
                type="button"
                onClick={isRtl ? handlePrev : handleNext}
                className="absolute right-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/75 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/15 transition-colors cursor-pointer"
                aria-label={isRtl ? 'الصورة السابقة' : 'Next screenshot'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={isRtl ? handleNext : handlePrev}
                className="absolute left-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/75 hover:bg-amber-400 text-white hover:text-slate-950 border border-white/15 transition-colors cursor-pointer"
                aria-label={isRtl ? 'الصورة التالية' : 'Previous screenshot'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#070f1d] border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-3">
              <span>{BILLI_GAME.screenshots[lightboxIdx].caption[lang]}</span>
              <span dir="ltr" className="font-mono tabular-nums text-amber-400 shrink-0">
                {lightboxIdx + 1} / {BILLI_GAME.screenshots.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
