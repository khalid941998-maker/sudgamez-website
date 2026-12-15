import React from 'react';
import { MapPin, Target, Sparkles, Smartphone, Shield, HeartHandshake } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0b0f15] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Studio Art */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#111722] shadow-2xl">
              <img
                src={STUDIO_DETAILS.studioImage}
                alt="SUDGAMEZ Studio Concept Art"
                className="w-full aspect-[4/3] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-[#0e141f] border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold text-white">Khartoum, Sudan</span>
                </div>
                <span className="text-slate-500 font-mono">Independent Mobile Studio</span>
              </div>
            </div>

            {/* Accent Card */}
            <div className="mt-4 p-4 rounded-xl bg-[#111722] border border-amber-500/20 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                Built for Sudan and Beyond
              </div>
              <p className="leading-relaxed">
                Created to demonstrate that authentic African cultural stories and technical excellence can thrive side-by-side on mobile devices worldwide.
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="space-y-2">
              <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                About The Studio
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Independent Game Development from <span className="text-amber-400">Sudan</span>
              </h2>
            </div>

            <p className="text-base text-slate-300 leading-relaxed font-body">
              {STUDIO_DETAILS.mission}
            </p>

            <p className="text-sm text-slate-400 leading-relaxed font-body">
              {STUDIO_DETAILS.vision}
            </p>

            {/* Core Studio Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Cultural Roots
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Transforming traditional folklore, heritage, and street games into engaging interactive worlds.
                </p>
              </div>

              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-2">
                  <Smartphone className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Android Native
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Optimized for varied hardware, zero bloated runtimes, and low mobile bandwidth consumption.
                </p>
              </div>

              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
                  <Shield className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Player First
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pure skill-based gameplay with offline functionality and respect for player time and privacy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
