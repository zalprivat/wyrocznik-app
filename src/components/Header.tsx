import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { TAROT_URL } from '../data/menu';
import { setMobileMenu, useMobileMenu } from '../utils/mobileMenu';
import { isIos } from '../utils/platform';
import { openSettings } from '../utils/settings';
import { CloseIcon, SettingsIcon } from './icons';
import { IosBack, IosTitle, useHasBack } from './IosNavigation';
import { Logo } from './Logo';
import { MegaMenu, MobileMegaMenu } from './MegaMenu';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const menuOpen = useMobileMenu();
  const { key } = useLocation();
  const hasBack = useHasBack();
  const menu = useRef<HTMLElement>(null);
  useBodyScrollLock(menuOpen);
  useSheetDrag(menu, menuOpen, () => setMobileMenu(false));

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
    <header className={hasBack ? 'site-header has-back' : 'site-header'}>
      <div className="container header-inner">
        {isIos && hasBack && <IosBack />}
        <Link to="/" className="brand-link" id="brand-home-link" aria-label="Wyrocznik, strona główna">
          <Logo className="brand-logo" />
        </Link>

        <MegaMenu />
        {isIos && <IosTitle />}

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

      {menuOpen && isIos && <div className="sheet-scrim" onClick={() => setMobileMenu(false)} />}
      {menuOpen && (
        <nav ref={menu} className="mobile-menu" id="mobile-menu" aria-label="Menu">
          {isIos && (
            <div className="sheet-head" data-grab>
              <p className="section-title">Dziedziny</p>
              <button type="button" className="icon-btn" aria-label="Zamknij menu" onClick={() => setMobileMenu(false)}>
                <CloseIcon />
              </button>
            </div>
          )}
          <MobileMegaMenu onNavigate={() => setMobileMenu(false)} />
          <Link to={TAROT_URL} className="btn" onClick={() => setMobileMenu(false)}>
            Postaw tarota
          </Link>
        </nav>
      )}
    </header>
  );
}
