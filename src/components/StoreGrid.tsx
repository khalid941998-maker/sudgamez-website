import React, { useState } from 'react';
import { Download, Mail, Check, Copy, ExternalLink } from 'lucide-react';
import {
  GAMES,
  GameId,
  STUDIO_DETAILS,
  getSafeHttpsUrl,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface StoreGridProps {
  onSelectGame: (gameId: GameId) => void;
}

export const StoreGrid: React.FC<StoreGridProps> = ({ onSelectGame }) => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | GameId>('all');
  const [copied, setCopied] = useState(false);

  const visibleGames = filter === 'all' ? GAMES : GAMES.filter((g) => g.id === filter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_DETAILS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
      {/* Compact Store Header & Interactive Filter Tabs */}
      <section className="space-y-5">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            {lang === 'ar'
              ? 'ألعاب SUDGAMEZ الرسمية على أندرويد'
              : 'Official SUDGAMEZ Android Games'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {STUDIO_DETAILS.descriptor[lang]}
            {' · '}
            {lang === 'ar'
              ? 'تحميل مباشر لملفات APK مجاناً بدون تسجيل.'
              : 'Free direct APK downloads. No login required.'}
          </p>
        </div>

        {/* Interactive filter bar (functional buttons) */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'تصفية الألعاب' : 'Filter games'}
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#131a26] border border-[#232f45] rounded-xl"
        >
          {(
            [
              { id: 'all', label: lang === 'ar' ? 'كل الألعاب' : 'All Games' },
              { id: 'khartoum', label: lang === 'ar' ? 'الخرطوم' : 'Khartoum' },
              { id: 'farrar', label: lang === 'ar' ? 'فِرّار' : 'FARRAR' },
              { id: 'billi', label: 'BILLI' },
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
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Uniform 3-Column App Store Catalog Grid */}
      <section aria-label={lang === 'ar' ? 'قائمة الألعاب' : 'Games catalog'}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {visibleGames.map((game) => {
            const safeApkUrl = getSafeHttpsUrl(game.apkDownloadUrl);
            const previewShots = game.screenshots.slice(0, 2);

            return (
              <article
                key={game.id}
                className="bg-[#131a26] border border-[#232f45] hover:border-emerald-500/50 rounded-2xl p-5 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-4">
                  {/* App Icon + Title + Unboxed Metadata */}
                  <button
                    type="button"
                    onClick={() => onSelectGame(game.id)}
                    className="w-full flex items-start gap-3.5 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                  >
                    <img
                      src={game.iconUrl}
                      alt={game.title[lang]}
                      width={68}
                      height={68}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-[68px] h-[68px] rounded-2xl object-cover bg-[#0b0f17] shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <h2 className="text-lg font-bold text-white leading-snug group-hover:text-emerald-400 transition-colors line-clamp-2">
                        {game.title[lang]}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-400">
                        <span>{game.category[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{game.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-slate-200">v{game.version}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-400 font-semibold">
                          {game.priceLabel[lang]}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Compact Description */}
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                    {game.shortSummary[lang]}
                  </p>

                  {/* Lightweight Screenshot Preview Strip (max 2 small WebP thumbs) */}
                  <button
                    type="button"
                    onClick={() => onSelectGame(game.id)}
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

                {/* Contiguous Action Row */}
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
                    onClick={() => onSelectGame(game.id)}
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

      {/* Compact About, Sponsorship & Contact Strip */}
      <section
        id="contact"
        className="pt-8 border-t border-[#232f45] grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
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
  );
};
