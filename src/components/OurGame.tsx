import React, { useState } from 'react';
import { Play, Download, Maximize2, X, ChevronLeft, ChevronRight, Layers, ShieldCheck, Flame, Cpu, Users } from 'lucide-react';
import { BILLI_GAME } from '../data/content';

interface OurGameProps {
  onOpenPlayBilli: () => void;
  onOpenApkModal: () => void;
}

export const OurGame: React.FC<OurGameProps> = ({ onOpenPlayBilli, onOpenApkModal }) => {
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'heritage'>('overview');

  const openLightbox = (index: number) => {
    setActiveScreenshotIdx(index);
  };

  const closeLightbox = () => {
    setActiveScreenshotIdx(null);
  };

  const nextScreenshot = () => {
    if (activeScreenshotIdx === null) return;
    setActiveScreenshotIdx((activeScreenshotIdx + 1) % BILLI_GAME.screenshots.length);
  };

  const prevScreenshot = () => {
    if (activeScreenshotIdx === null) return;
    setActiveScreenshotIdx(
      (activeScreenshotIdx - 1 + BILLI_GAME.screenshots.length) % BILLI_GAME.screenshots.length
    );
  };

  return (
    <section id="our-game" className="py-20 lg:py-28 bg-[#090d14] border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Flagship Release
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              BILLI – <span className="text-amber-400">Sudanese Marble Duel</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              From the sandy courtyards of Omdurman and Khartoum to modern touchscreen duels.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenPlayBilli}
              className="px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center gap-2 shadow-md shadow-amber-500/20"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Web Sandbox</span>
            </button>
            <button
              onClick={onOpenApkModal}
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Download APK</span>
            </button>
          </div>
        </div>

        {/* Game Hero Spotlight Card */}
        <div className="bg-[#111722] border border-amber-500/20 rounded-2xl p-6 sm:p-8 lg:p-10 mb-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* App Icon & Quick Snapshot */}
            <div className="lg:col-span-4 flex flex-col items-center text-center p-6 bg-[#0c1017] border border-slate-800/80 rounded-xl">
              <div className="relative mb-5 group">
                <img
                  src={BILLI_GAME.iconUrl}
                  alt="BILLI App Icon"
                  className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover shadow-2xl border-2 border-amber-500/40 group-hover:scale-102 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md">
                  Official Icon
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-1">
                {BILLI_GAME.title}
              </h3>
              <p className="text-xs text-amber-300 font-medium mb-3">
                {BILLI_GAME.subtitle}
              </p>

              <div className="w-full pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1.5 font-mono">
                <div className="flex justify-between">
                  <span>Version:</span>
                  <span className="text-slate-200">{BILLI_GAME.version}</span>
                </div>
                <div className="flex justify-between">
                  <span>Download Size:</span>
                  <span className="text-amber-400">{BILLI_GAME.packageSize}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform:</span>
                  <span className="text-slate-200">Android 6.0+</span>
                </div>
                <div className="flex justify-between">
                  <span>Category:</span>
                  <span className="text-slate-200">Physics Sports / Duel</span>
                </div>
              </div>
            </div>

            {/* Narrative & Tabbed Deep Dive */}
            <div className="lg:col-span-8 space-y-6">
              {/* Segmented Tab Controls */}
              <div className="flex items-center gap-1.5 p-1 bg-[#090d14] border border-slate-800 rounded-xl max-w-md">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === 'features'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Gameplay Features
                </button>
                <button
                  onClick={() => setActiveTab('heritage')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === 'heritage'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sudanese Heritage
                </button>
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <p className="text-slate-200 text-base leading-relaxed">
                    {BILLI_GAME.description}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Designed from the ground up for Android mobile hardware, BILLI features tactile aiming, genuine sand-friction calculations, and zero battery-draining bloat. Play solo against adaptive AI or duel a friend on the same screen.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 bg-[#0c1017] border border-slate-800 rounded-lg">
                      <div className="text-[11px] text-slate-400 uppercase">Engine</div>
                      <div className="text-sm font-semibold text-white">Custom 2D/3D Hybrid</div>
                    </div>
                    <div className="p-3 bg-[#0c1017] border border-slate-800 rounded-lg">
                      <div className="text-[11px] text-slate-400 uppercase">Framerate</div>
                      <div className="text-sm font-semibold text-emerald-400">Locked 60 FPS</div>
                    </div>
                    <div className="p-3 bg-[#0c1017] border border-slate-800 rounded-lg col-span-2 sm:col-span-1">
                      <div className="text-[11px] text-slate-400 uppercase">Connection</div>
                      <div className="text-sm font-semibold text-amber-300">100% Offline Capable</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Features */}
              {activeTab === 'features' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-in fade-in duration-200">
                  {BILLI_GAME.features.slice(0, 4).map((f) => (
                    <div
                      key={f.title}
                      className="p-3.5 bg-[#0c1017] border border-slate-800 rounded-xl space-y-1"
                    >
                      <div className="text-xs font-bold text-amber-400 flex items-center justify-between">
                        <span>{f.title}</span>
                        <span className="text-[10px] text-slate-400 font-normal font-mono">
                          {f.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Heritage */}
              {activeTab === 'heritage' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <div className="p-4 bg-[#0c1017] border border-slate-800 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Flame className="w-4 h-4 text-amber-400" />
                      <span>The Street Culture of "Billi" (بلي)</span>
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      In Sudan, generations of kids and teenagers gathered at sundown in sandy side-streets to play "Billi". Digging a circular hollow (the "Mormor") into the packed earth, players wagered their finest glass marbles, utilizing specialized knuckle-flick styles like the "Tish" and "Lamm".
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      SUDGAMEZ preserves this living tradition with absolute reverence, capturing the authentic audio acoustics of glass colliding and sand scattering.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Screenshots Gallery Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                In-Game Screenshots & Key Art
              </h3>
              <p className="text-xs text-slate-400">
                Tap any preview to inspect in full resolution
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BILLI_GAME.screenshots.map((s, idx) => (
              <div
                key={s.caption}
                onClick={() => openLightbox(idx)}
                className="group relative bg-[#111722] border border-slate-800 hover:border-amber-400/50 rounded-xl overflow-hidden cursor-pointer shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-black/50">
                  <img
                    src={s.url}
                    alt={s.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 bg-[#0e141f] border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                      {s.category}
                    </div>
                    <div className="text-xs text-slate-200 font-medium truncate max-w-[220px]">
                      {s.caption}
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-slate-800 text-slate-400 group-hover:text-white group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {activeScreenshotIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-4xl bg-[#111722] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              {/* Lightbox Header */}
              <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-800 bg-[#0d121b]">
                <div className="text-xs text-slate-300">
                  <span className="text-amber-400 font-bold mr-2">
                    {BILLI_GAME.screenshots[activeScreenshotIdx].category}
                  </span>
                  <span>{BILLI_GAME.screenshots[activeScreenshotIdx].caption}</span>
                </div>
                <button
                  onClick={closeLightbox}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Image Viewport */}
              <div className="relative bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                <img
                  src={BILLI_GAME.screenshots[activeScreenshotIdx].url}
                  alt={BILLI_GAME.screenshots[activeScreenshotIdx].caption}
                  className="max-h-[70vh] w-auto object-contain select-none"
                  referrerPolicy="no-referrer"
                />

                <button
                  onClick={prevScreenshot}
                  className="absolute left-3 p-2 rounded-full bg-black/60 hover:bg-amber-400 hover:text-slate-950 text-white transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={nextScreenshot}
                  className="absolute right-3 p-2 rounded-full bg-black/60 hover:bg-amber-400 hover:text-slate-950 text-white transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Footer */}
              <div className="px-6 py-3 bg-[#0d121b] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Screenshot {activeScreenshotIdx + 1} of {BILLI_GAME.screenshots.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      closeLightbox();
                      onOpenPlayBilli();
                    }}
                    className="text-amber-400 hover:underline"
                  >
                    Play in Web Simulator
                  </button>
                  <span>·</span>
                  <button
                    onClick={() => {
                      closeLightbox();
                      onOpenApkModal();
                    }}
                    className="text-slate-300 hover:text-white"
                  >
                    Download APK
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
