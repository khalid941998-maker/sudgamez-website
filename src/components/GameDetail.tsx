import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { AppListing, getSafeHttpsUrl } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { Lightbox } from './Lightbox';

interface GameDetailProps {
  game: AppListing;
  onBack: () => void;
}

export const GameDetail: React.FC<GameDetailProps> = ({ game, onBack }) => {
  const { lang, isRtl } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const safeApkUrl = getSafeHttpsUrl(game.apkDownloadUrl);
  const safeFacebookUrl = game.facebookUrl ? getSafeHttpsUrl(game.facebookUrl) : '';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const isMedical = game.section === 'medical';

  const accentTextClass = isMedical ? 'text-cyan-400' : 'text-emerald-400';
  const primaryBtnClass = isMedical
    ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950';
  const shotBorderHoverClass = isMedical
    ? 'hover:border-cyan-500/60'
    : 'hover:border-emerald-500/60';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Back to Store */}
      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-2 text-sm font-semibold text-slate-300 ${
          isMedical ? 'hover:text-cyan-400' : 'hover:text-emerald-400'
        } cursor-pointer transition-colors`}
      >
        <BackIcon className="w-4 h-4 shrink-0" />
        <span>{lang === 'ar' ? 'العودة إلى المتجر' : 'Back to store'}</span>
      </button>

      {/* App Store Header */}
      <section className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
        <img
          src={game.iconUrl}
          alt={game.title[lang]}
          width={96}
          height={96}
          referrerPolicy="no-referrer"
          className="w-22 h-22 sm:w-24 sm:h-24 rounded-2xl object-cover bg-[#131a26] shrink-0 shadow-lg"
        />

        <div className="flex-1 min-w-0 space-y-3">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight text-balance">
              {game.title[lang]}
            </h1>
            <div className={`text-sm font-semibold ${accentTextClass}`}>
              {game.developer}
              <span className="text-slate-500 mx-2" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300 font-normal">{game.secondaryTitle[lang]}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300">
            <span>{game.category[lang]}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>{game.platform}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums font-semibold">v{game.version}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className={`font-bold ${accentTextClass}`}>{game.priceLabel[lang]}</span>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            {safeApkUrl && (
              <a
                href={safeApkUrl}
                download={game.apkFileName}
                rel="noopener noreferrer"
                className={`min-h-[48px] px-7 py-3 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-colors ${primaryBtnClass}`}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? `تحميل APK مجاناً (v${game.version})`
                    : `DOWNLOAD APK (v${game.version})`}
                </span>
              </a>
            )}

            {safeFacebookUrl && (
              <a
                href={safeFacebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#131a26] hover:bg-[#1b2537] border border-[#232f45] text-slate-100 font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>{lang === 'ar' ? 'صفحة Facebook الرسمية' : 'Official Facebook Page'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Screenshots Horizontal Scroll Strip */}
      <section className="space-y-3 pt-6 border-t border-[#232f45]">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-white">
            {lang === 'ar' ? 'لقطات الشاشة' : 'Screenshots'}
          </h2>
          <span className="text-xs text-slate-400">
            {lang === 'ar' ? 'اضغط للتكبير' : 'Tap to enlarge'}
          </span>
        </div>

        <div className="strip-scroll flex gap-3 overflow-x-auto pb-2 snap-x">
          {game.screenshots.map((shot, idx) => (
            <button
              key={shot.thumbUrl}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative shrink-0 w-44 sm:w-52 rounded-2xl overflow-hidden bg-[#131a26] border border-[#232f45] ${shotBorderHoverClass} snap-start cursor-pointer text-start transition-colors`}
            >
              <div className="aspect-[9/19] w-full bg-[#0b0f17] overflow-hidden">
                <img
                  src={shot.thumbUrl}
                  alt={shot.alt[lang]}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <span
                className={`absolute top-2.5 ${
                  isRtl ? 'left-2.5' : 'right-2.5'
                } p-1.5 rounded-lg bg-black/70 text-white opacity-80 group-hover:opacity-100`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <div className="px-3 py-2 text-xs font-semibold text-slate-200 truncate">
                {shot.shortLabel[lang]}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="space-y-3 pt-6 border-t border-[#232f45]">
        <h2 className="text-lg font-bold text-white">
          {isMedical
            ? lang === 'ar'
              ? 'عن هذا التطبيق'
              : 'About this app'
            : lang === 'ar'
            ? 'عن هذه اللعبة'
            : 'About this game'}
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
          {game.descriptionParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph[lang]}</p>
          ))}
        </div>
      </section>

      {/* Features / Game Modes */}
      {game.modes && game.modes.length > 0 && (
        <section className="space-y-3 pt-6 border-t border-[#232f45]">
          <h2 className="text-lg font-bold text-white">
            {game.featuresLabel
              ? game.featuresLabel[lang]
              : lang === 'ar'
              ? 'المميزات'
              : 'Highlights'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {game.modes.map((mode) => (
              <div
                key={mode.name.en}
                className="p-4 rounded-xl bg-[#131a26] border border-[#232f45] space-y-1"
              >
                <div className="text-sm font-bold text-white">{mode.name[lang]}</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {mode.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* App Info */}
      <section className="space-y-3 pt-6 border-t border-[#232f45]">
        <h2 className="text-lg font-bold text-white">
          {lang === 'ar' ? 'معلومات التطبيق' : 'App info'}
        </h2>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-400">{lang === 'ar' ? 'المطور' : 'Developer'}</dt>
            <dd dir="ltr" className="font-semibold text-white mt-0.5 text-start">
              {game.developer}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">{lang === 'ar' ? 'الإصدار' : 'Version'}</dt>
            <dd className="font-semibold text-white tabular-nums mt-0.5">{game.version}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">{lang === 'ar' ? 'المنصة' : 'Platform'}</dt>
            <dd className="font-semibold text-white mt-0.5">{game.platform}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">{lang === 'ar' ? 'السعر' : 'Price'}</dt>
            <dd className={`font-semibold mt-0.5 ${accentTextClass}`}>
              {game.priceLabel[lang]}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-4">
            <dt className="text-xs text-slate-400">{lang === 'ar' ? 'اسم الحزمة' : 'Package'}</dt>
            <dd
              dir="ltr"
              className="font-mono text-xs sm:text-sm text-slate-200 mt-0.5 text-start break-all"
            >
              {game.packageName}
            </dd>
          </div>
        </dl>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          screenshots={game.screenshots}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onChangeIndex={setLightboxIdx}
        />
      )}
    </div>
  );
};
