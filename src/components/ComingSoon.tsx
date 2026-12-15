import React, { useState } from 'react';
import { Sparkles, Bell, Check, Clock, ChevronRight } from 'lucide-react';
import { UPCOMING_GAMES } from '../data/content';

export const ComingSoon: React.FC = () => {
  const [notifiedGames, setNotifiedGames] = useState<Record<string, boolean>>({});

  const handleNotifyToggle = (gameId: string) => {
    setNotifiedGames((prev) => ({
      ...prev,
      [gameId]: !prev[gameId],
    }));
  };

  return (
    <section id="coming-soon" className="py-20 lg:py-28 bg-[#090d14] border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl space-y-2">
          <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            In The Pipeline
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Upcoming Games from <span className="text-amber-400">SUDGAMEZ</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Exploring fresh narratives, folklore puzzles, and high-energy arcade experiences currently in concept and pre-production.
          </p>
        </div>

        {/* Upcoming Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {UPCOMING_GAMES.map((game, index) => {
            const isNotified = notifiedGames[game.id];
            return (
              <div
                key={game.id}
                className="bg-[#111722] border border-slate-800 hover:border-amber-500/30 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-lg"
              >
                <div className="space-y-4">
                  {/* Clean unboxed metadata strip */}
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-amber-400 font-semibold">
                      0{index + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-slate-300 font-medium">{game.stage}</span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="text-slate-400">{game.targetPlatform}</span>
                    </div>
                  </div>

                  {/* Title & Arabic Lockup */}
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {game.title}
                    </h3>
                    {game.arabicTitle && (
                      <span className="text-xs text-amber-300/80 font-medium font-body" dir="rtl">
                        {game.arabicTitle}
                      </span>
                    )}
                    <div className="text-xs text-slate-400 mt-1">
                      {game.genre}
                    </div>
                  </div>

                  {/* Synopsis */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {game.synopsis}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Planned Highlights
                    </div>
                    {game.highlights.map((h) => (
                      <div key={h} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-amber-400 mt-0.5">•</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action: Wishlist / Stay Updated */}
                <div className="pt-6 mt-6 border-t border-slate-800/80">
                  <button
                    onClick={() => handleNotifyToggle(game.id)}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                      isNotified
                        ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-800 hover:bg-slate-750 border border-slate-700/80 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isNotified ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Interest Registered</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5 text-amber-400" />
                        <span>Notify Me on Beta Release</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
