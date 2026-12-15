import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurGame } from './components/OurGame';
import { About } from './components/About';
import { ComingSoon } from './components/ComingSoon';
import { Sponsors } from './components/Sponsors';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ApkModal } from './components/ApkModal';
import { PlayBilliModal } from './components/PlayBilliModal';
import { Play, Download } from 'lucide-react';

export default function App() {
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);
  const [isPlayBilliModalOpen, setIsPlayBilliModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('Sponsorship / Brand Partnership');

  const handleSponsorInquiry = () => {
    setContactSubject('Sponsorship / Brand Partnership');
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f15] text-slate-100 font-body selection:bg-amber-400 selection:text-slate-950 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        onOpenApkModal={() => setIsApkModalOpen(true)}
        onOpenPlayBilli={() => setIsPlayBilliModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenPlayBilli={() => setIsPlayBilliModalOpen(true)}
          onOpenApkModal={() => setIsApkModalOpen(true)}
        />

        {/* 2. Our Game: BILLI – Sudanese Marble Duel */}
        <OurGame
          onOpenPlayBilli={() => setIsPlayBilliModalOpen(true)}
          onOpenApkModal={() => setIsApkModalOpen(true)}
        />

        {/* 3. About SUDGAMEZ */}
        <About />

        {/* 4. Coming Soon (Upcoming Games) */}
        <ComingSoon />

        {/* 5. Sponsors & Brand Partnerships */}
        <Sponsors onSelectSponsorSubject={handleSponsorInquiry} />

        {/* 6. Contact & 7. Social Media */}
        <Contact initialSubject={contactSubject} />
      </main>

      {/* Footer */}
      <Footer
        onOpenApkModal={() => setIsApkModalOpen(true)}
        onOpenPlayBilli={() => setIsPlayBilliModalOpen(true)}
      />

      {/* Modals */}
      <ApkModal
        isOpen={isApkModalOpen}
        onClose={() => setIsApkModalOpen(false)}
      />

      <PlayBilliModal
        isOpen={isPlayBilliModalOpen}
        onClose={() => setIsPlayBilliModalOpen(false)}
        onOpenApkModal={() => {
          setIsPlayBilliModalOpen(false);
          setIsApkModalOpen(true);
        }}
      />

      {/* Mobile Sticky Action Cap (< 15% viewport height per design rules) */}
      <aside aria-label="Mobile quick actions" className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0d121b]/95 backdrop-blur-md border-t border-slate-800 p-2.5 flex items-center gap-2">
        <button
          onClick={() => setIsPlayBilliModalOpen(true)}
          className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-semibold text-amber-300 flex items-center justify-center gap-1.5 transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Play BILLI</span>
        </button>
        <button
          onClick={() => setIsApkModalOpen(true)}
          className="flex-1 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-amber-500/20"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Get APK (24M)</span>
        </button>
      </aside>
    </div>
  );
}
