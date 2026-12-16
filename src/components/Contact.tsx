import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Copy, Check, Send, MessageCircle, Share2, Clock } from 'lucide-react';
import { STUDIO_DETAILS, getSafeHttpsUrl } from '../data/content';
import { SudaneseGeometricDivider } from './Decorations';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [activeSocialNotice, setActiveSocialNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(STUDIO_DETAILS.email);
      setCopyError(false);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
      setCopyError(true);
      setTimeout(() => setCopyError(false), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#070f1e] overflow-hidden"
    >
      <SudaneseGeometricDivider className="mb-14" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <div className="text-xs sm:text-sm font-bold text-amber-400 tracking-wide">
            تواصل معنا
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            خلّينا على تواصل
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            للاستفسارات، فرص الرعاية، أو مقترحات اللاعبين — تواصل معنا مباشرة عبر البريد الرسمي أو تابع مساحاتنا الاجتماعية الجاهزة.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* البريد الإلكتروني الرسمي */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0c172b] border border-amber-400/30 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-400 flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  البريد الإلكتروني الرسمي
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  القناة المباشرة للتواصل مع فريق SUDGAMEZ للاستفسارات العامة والرعايات.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#060c18] border border-slate-800 space-y-3.5">
                <a
                  href={`mailto:${STUDIO_DETAILS.email}`}
                  dir="ltr"
                  className="block text-center font-mono text-base sm:text-lg font-bold text-amber-400 hover:text-amber-300 transition-colors break-all"
                >
                  {STUDIO_DETAILS.email}
                </a>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`mailto:${STUDIO_DETAILS.email}`}
                    className="btn-game-gold flex-1 min-h-[46px] px-4 py-2.5 rounded-xl text-slate-950 font-display font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال رسالة</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-game-navy min-h-[46px] px-4 py-2.5 rounded-xl text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>نسخ البريد</span>
                      </>
                    )}
                  </button>
                </div>

                {copyError && (
                  <p role="status" className="text-xs text-amber-300 text-center">
                    تعذر النسخ التلقائي — يمكنك نسخ البريد يدوياً أو الضغط على «إرسال رسالة».
                  </p>
                )}
              </div>
            </div>

            <div className="text-xs text-slate-400 pt-3 border-t border-slate-800/80">
              نرحب دائماً باللاعبين، المطورين، والشركات السودانية.
            </div>
          </div>

          {/* مساحات منصات التواصل الاجتماعي الجاهزة للإضافة */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0c172b] border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Share2 className="w-5 h-5 text-amber-400" />
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                    حسابات التواصل الاجتماعي
                  </h3>
                </div>
                <span className="text-xs text-slate-400">
                  مساحات جاهزة لإضافة الحسابات الرسمية
                </span>
              </div>

              <div className="divide-y divide-slate-800/90 border-t border-b border-slate-800/90">
                {STUDIO_DETAILS.socialChannels.map((channel) => {
                  const safeUrl = getSafeHttpsUrl(channel.url);
                  const Icon =
                    channel.id === 'whatsapp'
                      ? MessageCircle
                      : channel.id === 'telegram'
                      ? Send
                      : Share2;

                  if (safeUrl) {
                    return (
                      <a
                        key={`${channel.id}-${channel.name}`}
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-4 flex items-center justify-between gap-4 group hover:bg-white/[0.02] px-2 rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div dir="ltr" className="font-display font-bold text-base text-white text-right">
                              {channel.name}
                            </div>
                            <p className="text-xs text-slate-400">{channel.description}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-amber-400 group-hover:underline shrink-0">
                          فتح الحساب
                        </span>
                      </a>
                    );
                  }

                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setActiveSocialNotice(channel.name)}
                      className="w-full text-right py-4 px-2 hover:bg-white/[0.02] rounded-xl transition-colors flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-[#070f1d] border border-slate-700/80 group-hover:border-amber-400/50 text-amber-400 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div dir="ltr" className="font-display font-bold text-base text-white text-right group-hover:text-amber-300 transition-colors">
                            {channel.name}
                          </div>
                          <p className="text-xs text-slate-400 truncate">
                            {channel.placeholderLabel}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 flex items-center gap-1.5 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>قريباً</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeSocialNotice && (
                <div className="p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200 flex items-center justify-between gap-3">
                  <span>
                    سيتم ربط حساب <strong dir="ltr">{activeSocialNotice}</strong> الرسمي فور إطلاقه. للتواصل الفوري استخدم البريد الإلكتروني:{' '}
                    <strong dir="ltr">{STUDIO_DETAILS.email}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSocialNotice(null)}
                    className="text-slate-300 hover:text-white underline shrink-0 cursor-pointer"
                  >
                    إخفاء
                  </button>
                </div>
              )}
            </div>

            <div className="text-xs text-slate-500 pt-2">
              لا يتم عرض أي روابط خارجية غير مؤكدة حفاظاً على مصداقية SUDGAMEZ.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
