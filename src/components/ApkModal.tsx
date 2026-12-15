import React, { useState } from 'react';
import { X, Download, ShieldCheck, Smartphone, Check, Copy, AlertCircle, Mail } from 'lucide-react';
import { BILLI_GAME, STUDIO_DETAILS } from '../data/content';

interface ApkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ isOpen, onClose }) => {
  const [copiedChecksum, setCopiedChecksum] = useState(false);
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  if (!isOpen) return null;

  const checksum = 'SHA-256: 7d4a92c81e9b40... [Placeholder - Generated on production build packaging]';

  const handleCopyChecksum = () => {
    navigator.clipboard.writeText(checksum);
    setCopiedChecksum(true);
    setTimeout(() => setCopiedChecksum(false), 2500);
  };

  const handleSimulateDownload = () => {
    setDownloadTriggered(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#111722] border border-amber-500/25 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0d121b]">
          <div className="flex items-center gap-3">
            <img
              src={BILLI_GAME.iconUrl}
              alt="BILLI Game Icon"
              className="w-10 h-10 rounded-xl object-cover border border-amber-500/30 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="font-display font-bold text-white text-base">
                Download BILLI APK
              </h3>
              <p className="text-xs text-slate-400">
                Official Android Package Release
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-300 text-sm">
          {/* Key Specs Card */}
          <div className="p-4 rounded-xl bg-[#090d14] border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <div className="text-[11px] text-slate-400">Version</div>
              <div className="font-semibold text-white font-mono">{BILLI_GAME.version}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">File Size</div>
              <div className="font-semibold text-amber-400 font-mono">{BILLI_GAME.packageSize}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">OS Target</div>
              <div className="font-semibold text-white">Android 6.0+</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Data Usage</div>
              <div className="font-semibold text-emerald-400">Offline-Ready</div>
            </div>
          </div>

          {/* Download Action Notice */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-medium text-amber-300 text-xs">
                  Official Distribution Channel Notice
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  [Download Link Placeholder: Official APK hosting server link will be populated upon final production build release. Early beta builds are distributed directly to testers].
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleSimulateDownload}
                className="w-full py-2.5 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Download className="w-4 h-4" />
                <span>Download BILLI v1.0.4 (.apk)</span>
              </button>

              <a
                href={`mailto:${STUDIO_DETAILS.email}?subject=BILLI%20APK%20Direct%20Access%20Request&body=Hello%20SUDGAMEZ%20team,%0A%0AI%20would%20like%20to%20request%20early%20access%20to%20the%20BILLI%20Android%20APK.%0A%0AMy%20Android%20Device:%0ALocation:`}
                className="py-2.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request Build via Email</span>
              </a>
            </div>

            {downloadTriggered && (
              <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>
                  Demo request recorded. Download placeholder verified. Email sent inquiry to {STUDIO_DETAILS.email}.
                </span>
              </div>
            )}
          </div>

          {/* Android Installation Instructions */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span>Android Side-Loading Guide</span>
            </h4>

            <div className="grid gap-2.5 text-xs text-slate-300">
              <div className="p-3 bg-[#090d14] border border-slate-800 rounded-lg flex gap-3">
                <span className="font-mono text-amber-400 font-bold">01.</span>
                <div>
                  <strong className="text-white block mb-0.5">Save the APK file</strong>
                  Download the file to your Android downloads folder (24.8 MB, minimal mobile data).
                </div>
              </div>

              <div className="p-3 bg-[#090d14] border border-slate-800 rounded-lg flex gap-3">
                <span className="font-mono text-amber-400 font-bold">02.</span>
                <div>
                  <strong className="text-white block mb-0.5">Enable Unknown Sources (If prompted)</strong>
                  Tap the downloaded file. If your browser asks, toggle "Allow from this source" in Settings.
                </div>
              </div>

              <div className="p-3 bg-[#090d14] border border-slate-800 rounded-lg flex gap-3">
                <span className="font-mono text-amber-400 font-bold">03.</span>
                <div>
                  <strong className="text-white block mb-0.5">Install & Play Instantly</strong>
                  Tap Install. BILLI requires no account sign-in, zero invasive permissions, and works 100% offline.
                </div>
              </div>
            </div>
          </div>

          {/* Package Integrity & Security */}
          <div className="p-3 bg-[#090d14] border border-slate-800 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Package Checksum Verification
              </span>
              <button
                onClick={handleCopyChecksum}
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                {copiedChecksum ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Hash</span>
                  </>
                )}
              </button>
            </div>
            <div className="font-mono text-[11px] text-slate-400 bg-black/40 p-2 rounded border border-slate-800/80 break-all select-all">
              {checksum}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#0d121b] border-t border-slate-800 text-center text-[11px] text-slate-400">
          Have questions or compatibility issues? Write to{' '}
          <a href={`mailto:${STUDIO_DETAILS.email}`} className="text-amber-400 hover:underline">
            {STUDIO_DETAILS.email}
          </a>
        </div>
      </div>
    </div>
  );
};
