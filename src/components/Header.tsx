import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { TAROT_URL } from '../data/menu';
import { setMobileMenu, useMobileMenu } from '../utils/mobileMenu';
import { openSettings } from '../utils/settings';
import { SettingsIcon } from './icons';
import { Logo } from './Logo';
import { MegaMenu, MobileMegaMenu } from './MegaMenu';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const menuOpen = useMobileMenu();
  const { key } = useLocation();
  useBodyScrollLock(menuOpen);

  useEffect(() => {
    setMobileMenu(false);
  }, [key]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenu(false);
    }
    // Panel istnieje tylko na wąskich ekranach — po poszerzeniu okna nie może blokować strony.
    const wide = window.matchMedia('(min-width: 1080px)');
    function onWide() {
      if (wide.matches) setMobileMenu(false);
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
            className="icon-btn header-settings"
            aria-label="Ustawienia"
            title="Ustawienia"
            onClick={() => openSettings()}
          >
            <SettingsIcon />
          </button>
          <ThemeToggle />
          <Link to={TAROT_URL} className="btn header-cta">
            Postaw tarota
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenu(!menuOpen)}
          >
            {menuOpen ? 'Zamknij' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Menu">
          <MobileMegaMenu onNavigate={() => setMobileMenu(false)} />
          <Link to={TAROT_URL} className="btn" onClick={() => setMobileMenu(false)}>
            Postaw tarota
          </Link>
        </nav>
      )}
    </header>
  );
}
