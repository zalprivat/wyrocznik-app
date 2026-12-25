import { useState } from 'react';
import { HashRouter, MemoryRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Agent } from './components/agent/Agent';
import { AstroDetailPage } from './pages/AstroDetailPage';
import { AstrologyPage } from './pages/AstrologyPage';
import { CollageBackground } from './components/CollageBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MenuLanding } from './components/MenuLanding';
import { HomePage } from './pages/HomePage';
import { DeckIndexPage } from './pages/DeckIndexPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { NumberDetailPage } from './pages/NumberDetailPage';
import { NumerologyPage } from './pages/NumerologyPage';
import { SpreadsPage } from './pages/SpreadsPage';
import { SymbolDetailPage } from './pages/SymbolDetailPage';
import { SymbolsPage } from './pages/SymbolsPage';
import { CardDetailPage } from './pages/CardDetailPage';
import { SettingsPanel } from './components/SettingsPanel';
import { UpdateNotifier } from './components/UpdateNotifier';

function isOpaqueOriginSandbox(): boolean {
  try {
    if (window.location.protocol === 'about:' || window.location.origin === 'null' || !window.location.origin) {
      return true;
    }
    new URL('/', window.location.origin);
    return false;
  } catch {
    return true;
  }
}

function App() {
  const [useMemoryRouter] = useState<boolean>(isOpaqueOriginSandbox);

  const Router = useMemoryRouter ? MemoryRouter : HashRouter;

  return (
    <Router>
      <CollageBackground />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/spis" element={<DeckIndexPage />} />
        <Route path="/rozklady" element={<SpreadsPage />} />
        <Route path="/symbole" element={<SymbolsPage />} />
        <Route path="/symbole/:id" element={<SymbolDetailPage />} />
        <Route path="/numerologia" element={<NumerologyPage />} />
        <Route path="/numerologia/:liczba" element={<NumberDetailPage />} />
        <Route path="/astrologia" element={<AstrologyPage />} />
        <Route path="/astrologia/:typ/:id" element={<AstroDetailPage />} />
        <Route path="/wiedza" element={<KnowledgePage />} />
        <Route path="/karta/:slug" element={<CardDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MenuLanding />

      <Footer />
      <UpdateNotifier />
      <Agent />
      <SettingsPanel />
    </Router>
  );
}

export default App;
