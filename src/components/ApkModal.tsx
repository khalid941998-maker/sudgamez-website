import React from 'react';
import { X, Smartphone, Clock, Mail, Download } from 'lucide-react';
import { BILLI_GAME, STUDIO_DETAILS, getSafeHttpsUrl } from '../data/content';

interface ApkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const safeApkUrl = getSafeHttpsUrl(BILLI_GAME.apkDownloadUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="تحميل لعبة BILLI"
    >
      <div className="relative w-full max-w-lg bg-[#0e1a2e] border border-amber-400/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* رأس النافذة */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-[#08101c]">
          <div className="flex items-center gap-3">
            <img
              src={BILLI_GAME.iconUrl}
              alt="أيقونة لعبة BILLI"
              className="w-11 h-11 rounded-xl object-contain bg-white p-0.5 border border-amber-400/40"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="font-display font-bold text-white text-base">
                {BILLI_GAME.title}
              </h3>
              <p className="text-xs text-slate-400">
                تحميل نسخة Android (APK)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* المحتوى */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm text-slate-200">
          {/* مساحة مخصصة لرابط APK الحقيقي */}
          <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/25 space-y-3">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <div className="font-display font-bold text-amber-300 text-sm">
                  مكان مخصص لرابط التحميل الرسمي (APK)
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  جاري تجهيز حزمة التثبيت النهائية للعبة <strong className="text-white">BILLI</strong> لضمان أفضل أداء على جميع هواتف Android. سيتم إضافة رابط التحميل المباشر هنا فور الإطلاق الرسمي دون أي روابط خارجية غير موثوقة.
                </p>
              </div>
            </div>

            {safeApkUrl ? (
              <a
                href={safeApkUrl}
                download
                rel="noopener noreferrer"
                className="btn-game-gold w-full min-h-[48px] py-2.5 px-4 rounded-xl text-slate-950 font-display font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>تحميل ملف APK المباشر</span>
              </a>
            ) : (
              <div className="p-3 rounded-xl bg-[#070f1d] border border-dashed border-amber-400/40 text-center text-xs text-amber-300">
                رابط تحميل ملف APK المباشر — [مساحة محجوزة للإطلاق الرسمي]
              </div>
            )}
          </div>

          {/* خطوات التثبيت على هواتف Android */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>جاهز لهواتف Android</span>
            </h4>
            <div className="p-3.5 rounded-xl bg-[#070f1d] border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1.5">
              <p>• مصممة لتعمل بسلاسة على هواتف Android بدون استهلاك كبير للبطارية أو البيانات.</p>
              <p>• تدعم اللعب بدون إنترنت (فردي، لاعبان، واي فاي محلي عبر نقطة الاتصال).</p>
            </div>
          </div>

          {/* زر التواصل للاستفسار أو طلب نسخة التجربة */}
          <div className="pt-1 flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${STUDIO_DETAILS.email}?subject=${encodeURIComponent('طلب تجربة أو إشعار إطلاق لعبة BILLI')}`}
              className="btn-game-gold flex-1 min-h-[46px] py-2.5 px-4 rounded-xl text-slate-950 font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>راسلنا للحصول على إشعار الإطلاق</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="btn-game-navy min-h-[46px] py-2.5 px-5 rounded-xl text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
