import React from 'react';
import { Play, Download, Smartphone, Sparkles, Compass } from 'lucide-react';
import { BILLI_GAME, STUDIO_DETAILS } from '../data/content';

interface HeroProps {
  onOpenPlayBilli: () => void;
  onOpenApkModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPlayBilli, onOpenApkModal }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-18 lg:pb-28">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-600/10 via-amber-500/5 to-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Brand Statement & Primary Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline & Regional Root */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-400">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>{STUDIO_DETAILS.tagline}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-400 font-normal">Born in Sudan</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] text-balance">
              Bringing Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">Sudanese Heritage</span> to Mobile Gaming
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-body">
              SUDGAMEZ crafts lightweight, culturally rooted mobile games engineered for smooth performance on Android smartphones. Experience our flagship title: <strong className="text-amber-300 font-semibold">BILLI – Sudanese Marble Duel</strong>.
            </p>

            {/* Prominent CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <button
                onClick={onOpenPlayBilli}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/25 active:scale-[0.98] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play BILLI Now</span>
              </button>

              <button
                onClick={onOpenApkModal}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-amber-400/60 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Download APK (24.8 MB)</span>
              </button>
            </div>

            {/* Zero-Pill Spec Metadata */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                <span>Android 6.0+</span>
              </span>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <span>Ultra-Low Data</span>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <span>Offline-Ready</span>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <span className="text-amber-400/90 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Pure Skill Duel</span>
              </span>
            </div>
          </div>

          {/* Right Column: Visual Focal Anchor */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Ring Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-[#121822] shadow-2xl group">
                <img
                  src={BILLI_GAME.heroBannerUrl}
                  alt="BILLI Sudanese Marble Duel Key Art"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim Overlay with Title & App Icon Badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={BILLI_GAME.iconUrl}
                      alt="BILLI App Icon"
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-400/60 shadow-lg shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-display font-extrabold text-white text-lg sm:text-xl tracking-tight leading-tight">
                        BILLI
                      </div>
                      <div className="text-xs font-medium text-amber-300">
                        Sudanese Marble Duel
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Flagship Mobile Game · SUDGAMEZ
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Quick Action Badge */}
              <div className="absolute -bottom-4 right-4 bg-[#0e141f] border border-amber-500/40 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>v1.0.4 Ready for Android</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
