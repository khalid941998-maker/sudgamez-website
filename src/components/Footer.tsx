import React from 'react';
import { Mail, ArrowUp, Github } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';

interface FooterProps {
  onOpenApkModal: () => void;
  onOpenPlayBilli: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenApkModal, onOpenPlayBilli }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070a0e] border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand & Mission column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#"
              className="font-display font-extrabold text-2xl text-white tracking-tight hover:text-amber-400 transition-colors inline-block"
            >
              SUDGAMEZ<span className="text-amber-400">.</span>
            </a>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Independent mobile game development studio from Sudan. Dedicated to culturally rooted, high-performance Android games and digital storytelling.
            </p>
            <div className="pt-2 text-slate-500 font-mono text-[11px]">
              Flagship Title: BILLI – Sudanese Marble Duel (Android 6.0+)
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Studio Navigation
            </div>
            <ul className="space-y-1.5">
              <li>
                <a href="#our-game" className="hover:text-amber-400 transition-colors">
                  BILLI – Marble Duel
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  About SUDGAMEZ
                </a>
              </li>
              <li>
                <a href="#coming-soon" className="hover:text-amber-400 transition-colors">
                  Upcoming Pipeline
                </a>
              </li>
              <li>
                <a href="#sponsors" className="hover:text-amber-400 transition-colors">
                  Brand Sponsorships
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  Contact Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Actions & Official Contact */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Player & Partner Desk
            </div>
            <p className="text-xs text-slate-400">
              For APK testing builds, business inquiries, or tournament sponsorships:
            </p>
            <a
              href={`mailto:${STUDIO_DETAILS.email}`}
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-mono font-semibold"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{STUDIO_DETAILS.email}</span>
            </a>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={onOpenPlayBilli}
                className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
              >
                Play Web Teaser
              </button>
              <button
                onClick={onOpenApkModal}
                className="px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors"
              >
                Download APK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & GitHub Pages notice */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-center sm:text-left">
            <span>© 2025–2026 SUDGAMEZ. All rights reserved.</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>Khartoum, Sudan</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="text-slate-400">GitHub Pages Compatible</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
