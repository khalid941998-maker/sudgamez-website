import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  Smartphone,
  Maximize2,
  X,
  ChevronRight,
  ChevronLeft,
  Images,
  Package,
} from 'lucide-react';
import { KHARTOUM_GAME, getSafeHttpsUrl } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { SudaneseGeometricDivider } from './Decorations';

interface KhartoumShowcaseProps {
  onOpenApkModal: () => void;
}

export const KhartoumShowcase: React.FC<KhartoumShowcaseProps> = ({ onOpenApkModal }) => {
  const { lang, isRtl } = useLanguage();
  const [selectedShotIdx, setSelectedShotIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const safeApkUrl = getSafeHttpsUrl(KHARTOUM_GAME.apkDownloadUrl);
  const secondaryShotIdx = (selectedShotIdx + 1) % KHARTOUM_GAME.screenshots.length;

  const handleNext = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % KHARTOUM_GAME.screenshots.length);
  };

  const handlePrev = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx(
      (lightboxIdx - 1 + KHARTOUM_GAME.screenshots.length) % KHARTOUM_GAME.screenshots.length
    );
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
      id="khartoum"
      className="relative py-20 sm:py-28 lg:py-32 bg-khartoum-arena overflow-hidden"
    >
      <SudaneseGeometricDivider className="mb-12 sm:mb-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        {/* Main Khartoum Game Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Text & Action Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:col-span-6 space-y-7 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            {/* Official Khartoum Game Icon + Title */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="relative shrink-0 self-start">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-3xl bg-emerald-500/25 blur-xl"
                />
                <img
                  src={KHARTOUM_GAME.iconUrl}
                  alt={
                    lang === 'ar'
                      ? 'أيقونة لعبة الخرطوم: عاصمة بتنبض الرسمية'
                      : 'Khartoum: A City That Never Stops Beating official game icon'
                  }
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-contain bg-[#071419] p-0.5 border-2 border-emerald-400/75 shadow-[0_14px_30px_rgba(16,185,129,0.28)]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="text-xs sm:text-sm font-bold text-emerald-400 tracking-wide">
                  {lang === 'ar'
                    ? 'إصدار SUDGAMEZ الرسمي · محاكاة مدينة ثلاثية الأبعاد'
                    : 'Official SUDGAMEZ Release · 3D City Simulation'}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white leading-[1.2] tracking-tight">
                  {lang === 'ar' ? (
                    <>
                      <span className="text-emerald-400">الخرطوم:</span>{' '}
                      <span>عاصمة بتنبض</span>
                    </>
                  ) : (
                    <>
                      <span className="text-emerald-400">Khartoum:</span>{' '}
                      <span>A City That Never Stops Beating</span>
                    </>
                  )}
                </h2>
                <div
                  dir="ltr"
                  className={`text-xs sm:text-sm font-mono font-semibold text-sky-300/90 ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  {lang === 'ar' ? KHARTOUM_GAME.fullEnglishName : KHARTOUM_GAME.arabicName}
                </div>
              </div>
            </div>

            {/* Confirmed Bilingual Game Description */}
            <div
              className={`space-y-3 text-base sm:text-lg text-slate-100 leading-[1.85] font-body ${
                isRtl
                  ? 'border-r-2 border-emerald-400/55 pr-4 sm:pr-5'
                  : 'border-l-2 border-emerald-400/55 pl-4 sm:pl-5'
              }`}
            >
              <p>{KHARTOUM_GAME.description[lang]}</p>
              <p className="text-sm sm:text-base text-slate-300/95">
                {lang === 'ar' ? KHARTOUM_GAME.description.en : KHARTOUM_GAME.description.ar}
              </p>
            </div>

            {/* Factual App Metadata (Platform, Version, Pricing, Package) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-2xl bg-[#091520]/90 border border-slate-800 px-3.5 py-3">
                <div className="text-[11px] text-slate-400 font-medium">
                  {lang === 'ar' ? 'المنصة' : 'Platform'}
                </div>
                <div className="font-display font-bold text-sm text-emerald-400 mt-0.5">
                  {KHARTOUM_GAME.platform}
                </div>
              </div>
              <div className="rounded-2xl bg-[#091520]/90 border border-slate-800 px-3.5 py-3">
                <div className="text-[11px] text-slate-400 font-medium">
                  {lang === 'ar' ? 'الإصدار' : 'Version'}
                </div>
                <div dir="ltr" className="font-mono font-bold tabular-nums text-sm text-sky-300 mt-0.5">
                  {KHARTOUM_GAME.version}
                </div>
              </div>
              <div className="rounded-2xl bg-[#091520]/90 border border-slate-800 px-3.5 py-3">
                <div className="text-[11px] text-slate-400 font-medium">
                  {lang === 'ar' ? 'السعر' : 'Price'}
                </div>
                <div className="font-display font-black text-sm text-amber-300 mt-0.5">
                  {KHARTOUM_GAME.priceLabel[lang]}
                </div>
              </div>
              <div className="rounded-2xl bg-[#091520]/90 border border-slate-800 px-3.5 py-3 col-span-2 sm:col-span-1">
                <div className="text-[11px] text-slate-400 font-medium">
                  {lang === 'ar' ? 'الحزمة' : 'Package'}
                </div>
                <div
                  dir="ltr"
                  title={KHARTOUM_GAME.packageName}
                  className="font-mono text-xs text-slate-200 truncate mt-1"
                >
                  {KHARTOUM_GAME.packageName}
                </div>
              </div>
            </div>

            {/* Primary Download CTA & Gallery Anchor */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {safeApkUrl ? (
                  <a
                    href={safeApkUrl}
                    download={KHARTOUM_GAME.apkFileName}
                    rel="noopener noreferrer"
                    className="btn-game-emerald min-h-[56px] px-8 py-4 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg flex items-center justify-center gap-3"
                  >
                    <Download className="w-5 h-5 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `تحميل APK مباشرة (إصدار ${KHARTOUM_GAME.version})`
                        : `DOWNLOAD APK (v${KHARTOUM_GAME.version})`}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenApkModal}
                    className="btn-game-emerald min-h-[56px] px-8 py-4 rounded-2xl text-slate-950 font-display font-black text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <Download className="w-5 h-5 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `تحميل APK مباشرة (إصدار ${KHARTOUM_GAME.version})`
                        : `DOWNLOAD APK (v${KHARTOUM_GAME.version})`}
                    </span>
                  </button>
                )}

                <a
                  href="#khartoum-gallery"
                  className="btn-game-navy min-h-[56px] px-6 py-4 rounded-2xl text-white border border-emerald-400/35 hover:border-emerald-400/75 font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2.5"
                >
                  <Images className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'ar' ? 'معرض صور اللعبة' : 'Screenshot Gallery'}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? `${KHARTOUM_GAME.platform} · ${KHARTOUM_GAME.priceLabel.ar}`
                      : `${KHARTOUM_GAME.platform} · ${KHARTOUM_GAME.priceLabel.en}`}
                  </span>
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Package className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>
                    {KHARTOUM_GAME.developer} · Android APK v{KHARTOUM_GAME.version}
                  </span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Featured Phone Frame Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex flex-col items-center"
          >
            <div className="relative w-full max-w-[440px] flex items-center justify-center py-4 sm:py-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/20 via-sky-400/18 to-amber-500/12 blur-3xl pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="absolute w-[90%] aspect-square rounded-full border border-emerald-400/20 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute w-[104%] aspect-square rounded-full border border-dashed border-sky-400/15 animate-orbit-slow pointer-events-none"
              />

              {/* Secondary depth preview behind main phone */}
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute top-12 w-[56%] rounded-[2rem] p-1.5 bg-slate-900/90 border border-slate-700/70 shadow-2xl opacity-65 pointer-events-none transition-all duration-300 ${
                  isRtl ? 'left-2 md:left-0 -rotate-6' : 'right-2 md:right-0 rotate-6'
                }`}
              >
                <img
                  src={KHARTOUM_GAME.screenshots[secondaryShotIdx].url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[9/19] object-cover object-top rounded-[1.6rem]"
                />
              </div>

              {/* Primary Phone Frame */}
              <div className="relative z-20 w-[78%] sm:w-[68%] group">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(selectedShotIdx)}
                  className="w-full block rounded-[2.4rem] p-2.5 bg-gradient-to-b from-emerald-400/75 via-slate-700 to-slate-900 shadow-[0_30px_70px_-10px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
                  aria-label={
                    lang === 'ar'
                      ? `تكبير لقطة الشاشة: ${KHARTOUM_GAME.screenshots[selectedShotIdx].title.ar}`
                      : `Zoom screenshot: ${KHARTOUM_GAME.screenshots[selectedShotIdx].title.en}`
                  }
                >
                  <div className="relative rounded-[1.9rem] overflow-hidden bg-[#06090f] border border-slate-800">
                    <img
                      src={KHARTOUM_GAME.screenshots[selectedShotIdx].url}
                      alt={KHARTOUM_GAME.screenshots[selectedShotIdx].alt[lang]}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[540px] object-contain bg-[#06090f] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span
                      className={`absolute top-4 ${
                        isRtl ? 'left-4' : 'right-4'
                      } p-2.5 rounded-xl bg-black/75 text-white border border-white/15 opacity-85 group-hover:opacity-100 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all shadow-lg`}
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* 4-Screenshot Quick Switcher */}
            <div className="mt-4 w-full max-w-[480px] space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {KHARTOUM_GAME.screenshots.map((shot, idx) => {
                  const isSelected = idx === selectedShotIdx;
                  return (
                    <button
                      key={shot.url}
                      type="button"
                      onClick={() => setSelectedShotIdx(idx)}
                      className={`p-1.5 rounded-2xl border transition-all flex items-center gap-2 cursor-pointer ${
                        isRtl ? 'text-right' : 'text-left'
                      } ${
                        isSelected
                          ? 'bg-[#091f22] border-emerald-400 shadow-lg shadow-emerald-500/15'
                          : 'bg-[#091120]/85 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={shot.url}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-8 h-12 rounded-lg object-cover object-top shrink-0 border border-slate-700"
                      />
                      <span
                        className={`text-[11px] font-display font-bold leading-snug line-clamp-2 ${
                          isSelected ? 'text-emerald-300' : 'text-slate-300'
                        }`}
                      >
                        {shot.shortLabel[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-center text-xs text-slate-400">
                <span className="text-emerald-300 font-semibold">
                  {KHARTOUM_GAME.screenshots[selectedShotIdx].title[lang]}
                </span>
                <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                <span>
                  {lang === 'ar' ? 'اضغط على الشاشة للتكبير' : 'Click screenshot to enlarge'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Responsive Khartoum Screenshot Gallery */}
        <div id="khartoum-gallery" className="pt-8 border-t border-emerald-400/20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs sm:text-sm font-bold text-emerald-400">
                {lang === 'ar' ? 'لقطات اللعب الحقيقية' : 'Official Gameplay Gallery'}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white">
                {lang === 'ar'
                  ? 'معرض صور الخرطوم: عاصمة بتنبض'
                  : 'Khartoum: A City That Never Stops Beating Screenshots'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              {lang === 'ar'
                ? 'اضغط على أي صورة لعرضها بالحجم الكامل'
                : 'Select any screenshot to view full screen'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {KHARTOUM_GAME.screenshots.map((shot, idx) => (
              <button
                key={shot.url}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative rounded-3xl overflow-hidden bg-[#0a101d] border border-slate-800 hover:border-emerald-400/70 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer flex flex-col text-start shadow-xl"
              >
                <div className="relative w-full aspect-[9/19] bg-[#06090f] overflow-hidden">
                  <img
                    src={shot.url}
                    alt={shot.alt[lang]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                  />
                  <span
                    className={`absolute top-3 ${
                      isRtl ? 'left-3' : 'right-3'
                    } p-2 rounded-xl bg-black/70 text-white border border-white/15 opacity-80 group-hover:opacity-100 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 space-y-1 bg-[#0a101d]">
                  <div className="font-display font-bold text-xs sm:text-sm text-white group-hover:text-emerald-300 transition-colors">
                    {shot.shortLabel[lang]}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {shot.caption[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={
            lang === 'ar'
              ? 'عرض صورة لعبة الخرطوم: عاصمة بتنبض'
              : 'Khartoum: A City That Never Stops Beating screenshot viewer'
          }
        >
          <div className="relative w-full max-w-2xl bg-[#071619] border border-emerald-400/35 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#050e12]">
              <div className="text-xs sm:text-sm font-display font-bold text-white truncate">
                {KHARTOUM_GAME.screenshots[lightboxIdx].title[lang]}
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

            <div className="relative flex-1 bg-[#04060a] flex items-center justify-center p-3 overflow-hidden">
              <img
                src={KHARTOUM_GAME.screenshots[lightboxIdx].url}
                alt={KHARTOUM_GAME.screenshots[lightboxIdx].alt[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain rounded-xl"
              />

              <button
                type="button"
                onClick={isRtl ? handlePrev : handleNext}
                className="absolute right-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/75 hover:bg-emerald-500 hover:text-slate-950 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label={isRtl ? 'الصورة السابقة' : 'Next screenshot'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={isRtl ? handleNext : handlePrev}
                className="absolute left-3 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/75 hover:bg-emerald-500 hover:text-slate-950 text-white border border-white/15 transition-colors cursor-pointer"
                aria-label={isRtl ? 'الصورة التالية' : 'Previous screenshot'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#050e12] border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between gap-3">
              <span>{KHARTOUM_GAME.screenshots[lightboxIdx].caption[lang]}</span>
              <span dir="ltr" className="font-mono tabular-nums text-emerald-400 shrink-0">
                {lightboxIdx + 1} / {KHARTOUM_GAME.screenshots.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
