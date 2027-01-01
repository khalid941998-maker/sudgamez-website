import React, { useState } from 'react';
import {
  Download,
  Mail,
  Check,
  Copy,
  ExternalLink,
  Stethoscope,
  Gamepad2,
  ArrowUpRight,
} from 'lucide-react';
import {
  AppId,
  AppListing,
  GAME_APPS,
  MEDICAL_APPS,
  STUDIO_DETAILS,
  getSafeHttpsUrl,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface StoreGridProps {
  onSelectApp: (appId: AppId) => void;
}

export const StoreGrid: React.FC<StoreGridProps> = ({ onSelectApp }) => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'medical' | 'games'>('all');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_DETAILS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  const showMedical = filter === 'all' || filter === 'medical';
  const showGames = filter === 'all' || filter === 'games';

  const renderMedicalSpotlight = (app: AppListing) => {
    const safeApkUrl = getSafeHttpsUrl(app.apkDownloadUrl);
    const previewShots = app.screenshots.slice(0, 3);

    return (
      <article
        key={app.id}
        className="relative overflow-hidden rounded-2xl bg-[#111927] border border-cyan-500/30 hover:border-cyan-400/60 p-5 sm:p-7 transition-colors"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* App Information & Direct Download */}
          <div className="lg:col-span-6 space-y-5">
            <button
              type="button"
              onClick={() => onSelectApp(app.id)}
              className="w-full flex items-start gap-4 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
            >
              <img
                src={app.iconUrl}
                alt={app.title[lang]}
                width={84}
                height={84}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-[84px] sm:h-[84px] rounded-2xl object-cover bg-[#0b0f17] shrink-0 shadow-lg"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="text-xs font-semibold text-cyan-400">
                  {lang === 'ar'
                    ? `${app.category.ar} · أحدث إصدار`
                    : `${app.category.en} · New Release`}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">
                  {app.title[lang]}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-slate-400">
                  <span className="text-slate-300">{app.developer}</span>
                  <span aria-hidden="true">·</span>
                  <span>{app.platform}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-slate-200 font-medium">
                    v{app.version}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-cyan-400 font-bold">{app.priceLabel[lang]}</span>
                </div>
              </div>
            </button>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {app.shortSummary[lang]}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              {safeApkUrl && (
                <a
                  href={safeApkUrl}
                  download={app.apkFileName}
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 whitespace-nowrap transition-colors shadow-lg shadow-cyan-500/15"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'ar'
                      ? `تحميل APK مجاناً (v${app.version})`
                      : `Download APK (v${app.version})`}
                  </span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelectApp(app.id)}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#1a2436] hover:bg-[#223047] border border-[#2c3a54] text-slate-100 font-semibold text-sm flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                <span>{lang === 'ar' ? 'تفاصيل التطبيق والصور' : 'Details & Screenshots'}</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400 shrink-0" />
              </button>
            </div>
          </div>

          {/* Interactive 3-Screenshot Showcase Strip */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onSelectApp(app.id)}
              className="w-full grid grid-cols-3 gap-2.5 sm:gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
              aria-label={
                lang === 'ar'
                  ? `استعراض لقطات شاشة تطبيق ${app.title.ar}`
                  : `View screenshots for ${app.title.en}`
              }
            >
              {previewShots.map((shot) => (
                <div
                  key={shot.thumbUrl}
                  className="aspect-[9/17] w-full rounded-xl overflow-hidden bg-[#0b0f17] border border-[#232f45] group-hover:border-cyan-500/40 transition-colors"
                >
                  <img
                    src={shot.thumbUrl}
                    alt={shot.alt[lang]}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="store-backdrop">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
        {/* Clean App Store Header + Category Switcher */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#232f45]">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              {lang === 'ar'
                ? 'متجر SUDGAMEZ للتطبيقات الطبية والألعاب'
                : 'SUDGAMEZ Medical Apps & Games Store'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {STUDIO_DETAILS.descriptor[lang]}
              {' · '}
              {lang === 'ar'
                ? 'تنزيل مباشر لملفات Android APK مجاناً بدون تسجيل.'
                : 'Free direct Android APK downloads without registration.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'الأقسام' : 'Store categories'}
            className="inline-flex items-center gap-1 p-1 bg-[#131a26] border border-[#232f45] rounded-xl self-start md:self-auto shrink-0"
          >
            {(
              [
                { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
                { id: 'medical', label: lang === 'ar' ? 'تطبيقات طبية' : 'Medical Apps' },
                { id: 'games', label: lang === 'ar' ? 'الألعاب' : 'Games' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? tab.id === 'medical'
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 1: MEDICAL APPS (Appearing First) */}
        {showMedical && (
          <section
            id="medical-apps"
            aria-labelledby="medical-apps-heading"
            className="space-y-5 scroll-mt-20"
          >
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                  <Stethoscope className="w-4 h-4 shrink-0" />
                  <span>{lang === 'ar' ? 'القسم الطبي' : 'Health & Reference'}</span>
                </div>
                <h2 id="medical-apps-heading" className="text-xl sm:text-2xl font-bold text-white">
                  {lang === 'ar' ? 'التطبيقات الطبية' : 'Medical Apps'}
                </h2>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">
                {lang === 'ar'
                  ? `${MEDICAL_APPS.length} تطبيق`
                  : `${MEDICAL_APPS.length} app`}
              </span>
            </div>

            <div className="space-y-5">{MEDICAL_APPS.map(renderMedicalSpotlight)}</div>
          </section>
        )}

        {/* SECTION 2: GAMES */}
        {showGames && (
          <section
            id="games"
            aria-labelledby="games-heading"
            className="space-y-5 scroll-mt-20"
          >
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Gamepad2 className="w-4 h-4 shrink-0" />
                  <span>{lang === 'ar' ? 'ألعاب سودانية مستقلة' : 'Independent Mobile Games'}</span>
                </div>
                <h2 id="games-heading" className="text-xl sm:text-2xl font-bold text-white">
                  {lang === 'ar' ? 'الألعاب' : 'Games'}
                </h2>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">
                {lang === 'ar'
                  ? `${GAME_APPS.length} ألعاب`
                  : `${GAME_APPS.length} games`}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {GAME_APPS.map((game) => {
                const safeApkUrl = getSafeHttpsUrl(game.apkDownloadUrl);
                const previewShots = game.screenshots.slice(0, 2);

                return (
                  <article
                    key={game.id}
                    className="bg-[#131a26] border border-[#232f45] hover:border-emerald-500/55 rounded-2xl p-5 flex flex-col justify-between gap-5 transition-colors"
                  >
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => onSelectApp(game.id)}
                        className="w-full flex items-start gap-3.5 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                      >
                        <img
                          src={game.iconUrl}
                          alt={game.title[lang]}
                          width={68}
                          height={68}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-[68px] h-[68px] rounded-2xl object-cover bg-[#0b0f17] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <h3 className="text-lg font-bold text-white leading-snug group-hover:text-emerald-400 transition-colors line-clamp-2">
                            {game.title[lang]}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-400">
                            <span>{game.category[lang]}</span>
                            <span aria-hidden="true">·</span>
                            <span>{game.platform}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-slate-200">v{game.version}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-400 font-semibold">
                              {game.priceLabel[lang]}
                            </span>
                          </div>
                        </div>
                      </button>

                      <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                        {game.shortSummary[lang]}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectApp(game.id)}
                        className="w-full grid grid-cols-2 gap-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                        aria-label={
                          lang === 'ar'
                            ? `عرض تفاصيل ولقطات ${game.title.ar}`
                            : `View details and screenshots for ${game.title.en}`
                        }
                      >
                        {previewShots.map((shot) => (
                          <div
                            key={shot.thumbUrl}
                            className="aspect-[9/16] max-h-48 w-full rounded-xl overflow-hidden bg-[#0b0f17]"
                          >
                            <img
                              src={shot.thumbUrl}
                              alt={shot.alt[lang]}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                            />
                          </div>
                        ))}
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                      {safeApkUrl && (
                        <a
                          href={safeApkUrl}
                          download={game.apkFileName}
                          rel="noopener noreferrer"
                          className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <Download className="w-4 h-4 shrink-0" />
                          <span>{lang === 'ar' ? 'تحميل APK' : 'Download APK'}</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectApp(game.id)}
                        className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1a2436] hover:bg-[#23314a] border border-[#2c3a54] text-slate-100 font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
                      >
                        {lang === 'ar' ? 'التفاصيل' : 'Details'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Compact About, Sponsorship & Contact Strip */}
        <section
          id="contact"
          className="pt-8 border-t border-[#232f45] grid grid-cols-1 md:grid-cols-2 gap-8 items-start scroll-mt-20"
        >
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              {lang === 'ar' ? 'عن SUDGAMEZ والشراكات' : 'About SUDGAMEZ & Partnerships'}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              {STUDIO_DETAILS.about[lang]}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              {lang === 'ar' ? 'التواصل والصفحات الرسمية' : 'Contact & Official Pages'}
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${STUDIO_DETAILS.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#131a26] hover:bg-[#1b2537] border border-[#232f45] text-sm text-slate-100 font-medium whitespace-nowrap transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span dir="ltr">{STUDIO_DETAILS.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#131a26] hover:bg-[#1b2537] border border-[#232f45] text-xs font-semibold text-slate-200 whitespace-nowrap cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{lang === 'ar' ? 'نسخ الإيميل' : 'Copy email'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
              {STUDIO_DETAILS.socialChannels.map((ch) => {
                const safeUrl = getSafeHttpsUrl(ch.url);
                if (!safeUrl) return null;
                return (
                  <a
                    key={ch.name}
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 font-medium transition-colors"
                  >
                    <span>{ch.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
