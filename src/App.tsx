import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { GameId } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GamesHub } from './components/GamesHub';
import { OurGame } from './components/OurGame';
import { FarrarShowcase } from './components/FarrarShowcase';
import { KhartoumShowcase } from './components/KhartoumShowcase';
import { About } from './components/About';
import { ComingSoon } from './components/ComingSoon';
import { Sponsors } from './components/Sponsors';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ApkModal } from './components/ApkModal';

const AppShell: React.FC = () => {
  const { dir } = useLanguage();
  const [apkModalGame, setApkModalGame] = useState<GameId | null>(null);

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#050a14] text-slate-100 font-body selection:bg-amber-400 selection:text-slate-950 flex flex-col"
    >
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. SUDGAMEZ Hero Section */}
        <Hero />

        {/* 2 & 3. Independent Game Development Intro + Our Games (BILLI & FARRAR) */}
        <GamesHub onOpenApkModal={(gameId) => setApkModalGame(gameId)} />

        {/* 4a. BILLI Individual Showcase */}
        <OurGame onOpenApkModal={() => setApkModalGame('billi')} />

        {/* 4b & 5. FARRAR Individual Showcase + Screenshot Gallery */}
        <FarrarShowcase onOpenApkModal={() => setApkModalGame('farrar')} />

        {/* 4c. Khartoum: A City That Never Stops Beating Showcase + Screenshot Gallery */}
        <KhartoumShowcase onOpenApkModal={() => setApkModalGame('khartoum')} />

        {/* 6. About SUDGAMEZ */}
        <About />

        {/* Upcoming Games */}
        <ComingSoon />

        {/* Sponsors & Partners */}
        <Sponsors />

        {/* 7. Contact Section */}
        <Contact />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Android APK Release / Info Modal */}
      <ApkModal
        gameId={apkModalGame}
        onClose={() => setApkModalGame(null)}
      />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </MotionConfig>
  );
}
