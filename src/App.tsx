import React, { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { APPS_CATALOG, AppId } from './data/content';
import { Navbar } from './components/Navbar';
import { StoreGrid } from './components/StoreGrid';
import { GameDetail } from './components/GameDetail';
import { Footer } from './components/Footer';

function parseAppIdFromHash(): AppId | null {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (
    hash === 'roshetta' ||
    hash === 'billi' ||
    hash === 'farrar' ||
    hash === 'khartoum'
  ) {
    return hash;
  }
  return null;
}

const AppShell: React.FC = () => {
  const { dir } = useLanguage();
  const [activeAppId, setActiveAppId] = useState<AppId | null>(() =>
    parseAppIdFromHash()
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveAppId(parseAppIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectApp = (appId: AppId | null) => {
    setActiveAppId(appId);
    if (appId) {
      window.history.replaceState(null, '', `#${appId}`);
    } else if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateSection = (sectionId: 'medical-apps' | 'games' | 'contact') => {
    if (activeAppId !== null) {
      setActiveAppId(null);
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeApp = activeAppId
    ? APPS_CATALOG.find((item) => item.id === activeAppId) ?? null
    : null;

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#0b0f17] text-slate-100 selection:bg-emerald-500 selection:text-slate-950 flex flex-col"
    >
      <Navbar
        activeAppId={activeAppId}
        onSelectApp={handleSelectApp}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {activeApp ? (
          <GameDetail game={activeApp} onBack={() => handleSelectApp(null)} />
        ) : (
          <StoreGrid onSelectApp={handleSelectApp} />
        )}
      </main>

      <Footer onSelectApp={handleSelectApp} />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
