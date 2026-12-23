import React from 'react';
import { motion } from 'motion/react';
import { Download, Smartphone, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  BILLI_GAME,
  FARRAR_GAME,
  KHARTOUM_GAME,
  GameId,
  STUDIO_DETAILS,
  getSafeHttpsUrl,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { SudaneseGeometricDivider } from './Decorations';

interface GamesHubProps {
  onOpenApkModal: (gameId: GameId) => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({ onOpenApkModal }) => {
  const { lang, isRtl } = useLanguage();

  const billiSafeApkUrl = getSafeHttpsUrl(BILLI_GAME.apkDownloadUrl);
  const farrarSafeApkUrl = getSafeHttpsUrl(FARRAR_GAME.apkDownloadUrl);
  const khartoumSafeApkUrl = getSafeHttpsUrl(KHARTOUM_GAME.apkDownloadUrl);

  const cards = [
    {
      id: 'billi' as GameId,
      sectionHref: '#billi',
      title: BILLI_GAME.title[lang],
      shortTitle: BILLI_GAME.shortTitle,
      secondaryTitle: lang === 'ar' ? 'BILLI · Sudanese Marble Duel' : 'بِلّي – تحدي البِلّي السوداني',
      summary: BILLI_GAME.shortSummary[lang],
      iconUrl: BILLI_GAME.iconUrl,
      iconAlt:
        lang === 'ar'
          ? 'أيقونة لعبة BILLI الرسمية'
          : 'BILLI – Sudanese Marble Duel official game icon',
      previewUrl: BILLI_GAME.screenshots[0].url,
      previewAlt: BILLI_GAME.screenshots[0].alt[lang],
      platform: BILLI_GAME.platform,
      version: BILLI_GAME.version,
      priceLabel: lang === 'ar' ? 'مجانية' : 'FREE',
      packageName: BILLI_GAME.packageName,
      safeApkUrl: billiSafeApkUrl,
      apkFileName: BILLI_GAME.apkFileName,
      accentBorder: 'border-sky-400/30 hover:border-amber-400/60',
      accentGlow: 'from-sky-500/15 via-amber-400/10 to-transparent',
      accentText: 'text-sky-400',
      ctaClass: 'btn-game-gold text-slate-950',
      iconFrameClass: 'bg-white p-1 border-amber-400/60',
    },
    {
      id: 'farrar' as GameId,
      sectionHref: '#farrar',
      title: FARRAR_GAME.title[lang],
      shortTitle: FARRAR_GAME.shortTitle,
      secondaryTitle: lang === 'ar' ? 'FARRAR: The Great Escape' : 'فِرّار: الهروب الكبير',
      summary: FARRAR_GAME.description[lang],
      iconUrl: FARRAR_GAME.iconUrl,
      iconAlt:
        lang === 'ar'
          ? 'أيقونة لعبة فِرّار الرسمية'
          : 'FARRAR: The Great Escape official game icon',
      previewUrl: FARRAR_GAME.screenshots[0].url,
      previewAlt: FARRAR_GAME.screenshots[0].alt[lang],
      platform: FARRAR_GAME.platform,
      version: FARRAR_GAME.version,
      priceLabel: lang === 'ar' ? 'مجانية' : 'FREE',
      packageName: FARRAR_GAME.packageName,
      safeApkUrl: farrarSafeApkUrl,
      apkFileName: FARRAR_GAME.apkFileName,
      accentBorder: 'border-orange-500/35 hover:border-orange-400/70',
      accentGlow: 'from-orange-500/15 via-red-500/10 to-transparent',
      accentText: 'text-orange-400',
      ctaClass: 'btn-game-orange text-white',
      iconFrameClass: 'bg-[#120b08] p-0.5 border-orange-400/65',
    },
    {
      id: 'khartoum' as GameId,
      sectionHref: '#khartoum',
      title: KHARTOUM_GAME.title[lang],
      shortTitle: lang === 'ar' ? 'الخرطوم' : KHARTOUM_GAME.shortTitle,
      secondaryTitle:
        lang === 'ar'
          ? KHARTOUM_GAME.fullEnglishName
          : KHARTOUM_GAME.arabicName,
      summary: KHARTOUM_GAME.description[lang],
      iconUrl: KHARTOUM_GAME.iconUrl,
      iconAlt:
        lang === 'ar'
          ? 'أيقونة لعبة الخرطوم: عاصمة بتنبض الرسمية'
          : 'Khartoum: A City That Never Stops Beating official game icon',
      previewUrl: KHARTOUM_GAME.screenshots[0].url,
      previewAlt: KHARTOUM_GAME.screenshots[0].alt[lang],
      platform: KHARTOUM_GAME.platform,
      version: KHARTOUM_GAME.version,
      priceLabel: KHARTOUM_GAME.priceLabel[lang],
      packageName: KHARTOUM_GAME.packageName,
      safeApkUrl: khartoumSafeApkUrl,
      apkFileName: KHARTOUM_GAME.apkFileName,
      accentBorder: 'border-emerald-500/35 hover:border-emerald-400/70',
      accentGlow: 'from-emerald-500/15 via-sky-500/10 to-transparent',
      accentText: 'text-emerald-400',
      ctaClass: 'btn-game-emerald text-slate-950',
      iconFrameClass: 'bg-[#071419] p-0.5 border-emerald-400/65',
    },
  ];

  return (
    <section
      id="our-game"
      className="relative py-18 sm:py-24 bg-[#060c18] overflow-hidden"
    >
      <div id="games" className="sr-only" aria-hidden="true" />
      <SudaneseGeometricDivider className="mb-12 sm:mb-16" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Introduction: Independent Game Development + Our Games header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>{STUDIO_DETAILS.introSection.kicker[lang]}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">{STUDIO_DETAILS.gamesHub.kicker[lang]}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
            {STUDIO_DETAILS.gamesHub.title[lang]}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-body">
            {STUDIO_DETAILS.introSection.description[lang]}
          </p>
        </motion.div>

        {/* Published Games Grid: BILLI, FARRAR & Khartoum */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {cards.map((game, index) => (
            <motion.article
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-[2rem] bg-[#0b1528] border ${game.accentBorder} p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8)] transition-colors overflow-hidden`}
            >
              {/* Ambient gradient wash */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${game.accentGlow} pointer-events-none`}
              />

              <div className="relative z-10 space-y-5">
                {/* Header lockup: Official Game Icon + Title + Unboxed metadata */}
                <div className="flex items-start gap-4">
                  <img
                    src={game.iconUrl}
                    alt={game.iconAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-18 h-18 sm:w-20 sm:h-20 rounded-2xl object-contain border-2 shrink-0 shadow-xl ${game.iconFrameClass}`}
                  />

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div
                      dir="ltr"
                      className={`text-xs font-mono font-semibold ${game.accentText} truncate ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {game.secondaryTitle}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-black text-white leading-tight">
                      {game.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 pt-0.5">
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>{game.platform}</span>
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono tabular-nums text-slate-200">
                        v{game.version}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-display font-bold text-amber-300">
                        {game.priceLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-200 leading-[1.8] font-body">
                  {game.summary}
                </p>

                {/* Preview Banner */}
                <a
                  href={game.sectionHref}
                  className="group relative block rounded-2xl overflow-hidden bg-[#060b14] border border-slate-800/90 hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 p-3">
                    <img
                      src={game.previewUrl}
                      alt={game.previewAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-16 h-26 rounded-xl object-cover object-top border border-slate-700/80 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="font-display font-bold text-sm text-white group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                        <span>
                          {lang === 'ar'
                            ? `عرض صفحة ${game.shortTitle} والصور`
                            : `Explore ${game.shortTitle} & Gallery`}
                        </span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {lang === 'ar'
                          ? 'اطّلع على التفاصيل الكاملة، لقطات اللعب الحقيقية، ومعلومات النسخة.'
                          : 'View full details, official screenshots, and Android release info.'}
                      </p>
                      <div dir="ltr" className="text-[11px] font-mono text-slate-500 truncate">
                        {game.packageName}
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Action row */}
              <div className="relative z-10 flex flex-col gap-2.5 pt-2 border-t border-slate-800/80">
                {game.safeApkUrl ? (
                  <a
                    href={game.safeApkUrl}
                    download={game.apkFileName}
                    rel="noopener noreferrer"
                    className={`${game.ctaClass} w-full min-h-[48px] px-4 py-3 rounded-2xl font-display font-black text-sm flex items-center justify-center gap-2 whitespace-nowrap`}
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `تحميل APK (${game.version})`
                        : `DOWNLOAD APK (v${game.version})`}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenApkModal(game.id)}
                    className={`${game.ctaClass} w-full min-h-[48px] px-4 py-3 rounded-2xl font-display font-black text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer`}
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `تحميل APK (${game.version})`
                        : `DOWNLOAD APK (v${game.version})`}
                    </span>
                  </button>
                )}

                <a
                  href={game.sectionHref}
                  className="btn-game-navy w-full min-h-[44px] px-4 py-2.5 rounded-2xl text-slate-200 hover:text-amber-300 border border-slate-700/80 hover:border-amber-400/50 font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>{lang === 'ar' ? 'التفاصيل ومعرض الصور' : 'Details & Gallery'}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
