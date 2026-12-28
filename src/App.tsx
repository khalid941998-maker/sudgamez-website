import React, { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { GAMES, GameId } from './data/content';
import { Navbar } from './components/Navbar';
import { StoreGrid } from './components/StoreGrid';
import { GameDetail } from './components/GameDetail';
import { Footer } from './components/Footer';

function parseGameIdFromHash(): GameId | null {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'billi' || hash === 'farrar' || hash === 'khartoum') {
    return hash;
  }
  return null;
}

const AppShell: React.FC = () => {
  const { dir } = useLanguage();
  const [activeGameId, setActiveGameId] = useState<GameId | null>(() =>
    parseGameIdFromHash()
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveGameId(parseGameIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectGame = (gameId: GameId | null) => {
    setActiveGameId(gameId);
    if (gameId) {
      window.history.replaceState(null, '', `#${gameId}`);
    } else if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeGame = activeGameId
    ? GAMES.find((game) => game.id === activeGameId) ?? null
    : null;

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#0b0f17] text-slate-100 selection:bg-emerald-500 selection:text-slate-950 flex flex-col"
    >
      <Navbar activeGameId={activeGameId} onSelectGame={handleSelectGame} />

      <main className="flex-1">
        {activeGame ? (
          <GameDetail game={activeGame} onBack={() => handleSelectGame(null)} />
        ) : (
          <StoreGrid onSelectGame={handleSelectGame} />
        )}
      </main>

      <Footer onSelectGame={handleSelectGame} />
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
