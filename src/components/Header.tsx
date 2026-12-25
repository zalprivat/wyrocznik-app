import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { openSettings } from '../utils/settings';
import { SettingsIcon } from './icons';
import { Logo } from './Logo';
import { MegaMenu, MobileMegaMenu } from './MegaMenu';
import { ThemeToggle } from './ThemeToggle';

const CTA_TARGET = '/rozklady?rozklad=co-bylo-co-jest-co-bedzie';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { key } = useLocation();
  useBodyScrollLock(menuOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [key]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    // Panel istnieje tylko na wąskich ekranach — po poszerzeniu okna nie może blokować strony.
    const wide = window.matchMedia('(min-width: 960px)');
    function onWide() {
      if (wide.matches) setMenuOpen(false);
    }
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" id="brand-home-link" aria-label="Wyrocznik, strona główna">
          <Logo className="brand-logo" />
        </Link>

        <MegaMenu />

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Ustawienia"
            title="Ustawienia"
            onClick={() => openSettings()}
          >
            <SettingsIcon />
          </button>
          <ThemeToggle />
          <Link to={CTA_TARGET} className="btn header-cta">
            Postaw tarota
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Zamknij' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Menu">
          <MobileMegaMenu onNavigate={() => setMenuOpen(false)} />
          <Link to={CTA_TARGET} className="btn" onClick={() => setMenuOpen(false)}>
            Postaw tarota
          </Link>
        </nav>
      )}
    </header>
  );
}
