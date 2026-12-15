import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

interface NavbarProps {
  onOpenApkModal: () => void;
  onOpenPlayBilli: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenApkModal, onOpenPlayBilli }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Our Game', href: '#our-game' },
    { label: 'About', href: '#about' },
    { label: 'Coming Soon', href: '#coming-soon' },
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0f15]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
          >
            SUDGAMEZ<span className="text-amber-400">.</span>
          </a>

          {/* Zone 2: 4–5 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 hover:underline decoration-amber-400/50 underline-offset-8"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenPlayBilli}
              className="px-3.5 py-1.5 text-xs font-semibold text-amber-300 hover:text-white border border-amber-500/30 hover:border-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Play Web Teaser
            </button>
            <button
              onClick={onOpenApkModal}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download APK</span>
            </button>
          </div>

          {/* Mobile Menu Button for Android/touch screens */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenApkModal}
              className="px-3 py-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>APK</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-800 bg-[#0d121b] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlayBilli();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-center text-amber-300 border border-amber-500/30 rounded-lg bg-amber-500/5 hover:bg-amber-500/10 transition-colors"
            >
              Play BILLI Online Demo
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApkModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-bold text-center text-slate-950 bg-amber-400 rounded-lg hover:bg-amber-300 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download BILLI APK (24.8 MB)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
