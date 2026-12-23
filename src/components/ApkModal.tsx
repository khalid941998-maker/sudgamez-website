import React from 'react';
import { X, Smartphone, Clock, Mail, Download } from 'lucide-react';
import {
  BILLI_GAME,
  FARRAR_GAME,
  KHARTOUM_GAME,
  GameId,
  STUDIO_DETAILS,
  getSafeHttpsUrl,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface ApkModalProps {
  gameId: GameId | null;
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ gameId, onClose }) => {
  const { lang } = useLanguage();

  if (!gameId) return null;

  const game =
    gameId === 'farrar'
      ? {
          title: FARRAR_GAME.title[lang],
          shortTitle: FARRAR_GAME.shortTitle,
          iconUrl: FARRAR_GAME.iconUrl,
          apkDownloadUrl: FARRAR_GAME.apkDownloadUrl,
          apkFileName: FARRAR_GAME.apkFileName,
          version: FARRAR_GAME.version,
          packageName: FARRAR_GAME.packageName,
          accentBorder: 'border-orange-400/35',
          ctaClass: 'btn-game-orange text-white',
        }
      : gameId === 'khartoum'
      ? {
          title: KHARTOUM_GAME.title[lang],
          shortTitle: KHARTOUM_GAME.shortTitle,
          iconUrl: KHARTOUM_GAME.iconUrl,
          apkDownloadUrl: KHARTOUM_GAME.apkDownloadUrl,
          apkFileName: KHARTOUM_GAME.apkFileName,
          version: KHARTOUM_GAME.version,
          packageName: KHARTOUM_GAME.packageName,
          accentBorder: 'border-emerald-400/35',
          ctaClass: 'btn-game-emerald text-slate-950',
        }
      : {
          title: BILLI_GAME.title[lang],
          shortTitle: BILLI_GAME.shortTitle,
          iconUrl: BILLI_GAME.iconUrl,
          apkDownloadUrl: BILLI_GAME.apkDownloadUrl,
          apkFileName: BILLI_GAME.apkFileName,
          version: BILLI_GAME.version,
          packageName: BILLI_GAME.packageName,
          accentBorder: 'border-amber-400/30',
          ctaClass: 'btn-game-gold text-slate-950',
        };

  const safeApkUrl = getSafeHttpsUrl(game.apkDownloadUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={
        lang === 'ar' ? `تحميل لعبة ${game.shortTitle}` : `Download ${game.shortTitle} Android APK`
      }
    >
      <div
        className={`relative w-full max-w-lg bg-[#0e1a2e] border ${game.accentBorder} rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-[#08101c]">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={game.iconUrl}
              alt={game.title}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl object-contain bg-white p-0.5 border border-amber-400/40 shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-display font-bold text-white text-base truncate">
                {game.title}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Android APK · v{game.version} · {game.packageName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm text-slate-200">
          <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/25 space-y-3">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="font-display font-bold text-amber-300 text-sm">
                  {safeApkUrl
                    ? lang === 'ar'
                      ? 'رابط التحميل الرسمي (Android APK)'
                      : 'Official Android APK Release'
                    : lang === 'ar'
                    ? 'مساحة رابط التحميل الرسمي (Android APK)'
                    : 'Android APK Release Configuration'}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {safeApkUrl
                    ? lang === 'ar'
                      ? `الإصدار ${game.version} من لعبة ${game.shortTitle} متاح الآن للتحميل المباشر على هواتف Android.`
                      : `${game.shortTitle} v${game.version} is ready for direct Android APK download.`
                    : lang === 'ar'
                    ? `جاري تجهيز رابط التنزيل المباشر للنسخة ${game.version} من لعبة ${game.shortTitle} (${game.packageName}) عبر المتغير المخصص FARRAR_APK_DOWNLOAD_URL فور رفع الحزمة الرسمية.`
                    : `The direct Android APK download link for ${game.shortTitle} v${game.version} (${game.packageName}) is pending release configuration via FARRAR_APK_DOWNLOAD_URL in src/data/content.ts.`}
                </p>
              </div>
            </div>

            {safeApkUrl ? (
              <a
                href={safeApkUrl}
                download={game.apkFileName}
                rel="noopener noreferrer"
                className={`${game.ctaClass} w-full min-h-[48px] py-2.5 px-4 rounded-xl font-display font-extrabold text-sm flex items-center justify-center gap-2`}
              >
                <Download className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? `تحميل ملف Android APK (${game.version})`
                    : `Download Android APK (v${game.version})`}
                </span>
              </a>
            ) : (
              <div className="p-3 rounded-xl bg-[#070f1d] border border-dashed border-amber-400/40 text-center text-xs text-amber-300 font-mono">
                {lang === 'ar'
                  ? `Android APK (v${game.version}) — بانتظار إضافة رابط الإصدار الرسمي`
                  : `Android APK (v${game.version}) — Awaiting verified release URL`}
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-400 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>
                {lang === 'ar' ? 'معلومات التثبيت على Android' : 'Android Package Details'}
              </span>
            </h4>
            <div className="p-3.5 rounded-xl bg-[#070f1d] border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1.5">
              <p>
                •{' '}
                {lang === 'ar'
                  ? `المطور: ${STUDIO_DETAILS.brandName} · الحزمة: ${game.packageName}`
                  : `Developer: ${STUDIO_DETAILS.brandName} · Package: ${game.packageName}`}
              </p>
              <p>
                •{' '}
                {lang === 'ar'
                  ? `الإصدار: ${game.version} · متوافقة مع هواتف Android`
                  : `Version: ${game.version} · Direct Android APK installer`}
              </p>
            </div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${STUDIO_DETAILS.email}?subject=${encodeURIComponent(
                lang === 'ar'
                  ? `طلب إشعار إطلاق ${game.shortTitle} (v${game.version})`
                  : `${game.shortTitle} v${game.version} APK Release Inquiry`
              )}`}
              className="btn-game-gold flex-1 min-h-[46px] py-2.5 px-4 rounded-xl text-slate-950 font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>
                {lang === 'ar' ? 'راسلنا لإشعار الإطلاق' : 'Email for Release Updates'}
              </span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn-game-navy min-h-[46px] py-2.5 px-5 rounded-xl text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              {lang === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
