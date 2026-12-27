import { Link, useLocation } from 'react-router-dom';
import { MENU, TAROT_URL } from '../data/menu';
import { setMobileMenu, useMobileMenu } from '../utils/mobileMenu';
import { openSettings, useSettingsOpen } from '../utils/settings';
import { BookIcon, CardsIcon, SearchIcon, SettingsIcon, WheelIcon } from './icons';

/** Główne miejsca pod kciukiem; widoczny tylko na telefonie. */
export function BottomBar() {
  const { pathname, search } = useLocation();
  const isMenuOpen = useMobileMenu();
  const hasSettings = useSettingsOpen();
  const isTable = pathname === '/rozklady' && search.includes('rozklad=');
  const isDomain =
    !isTable &&
    (pathname.startsWith('/karta') ||
      MENU.some(({ id, to }) => id !== 'horoscopes' && pathname.startsWith(to)));
  const current = (isActive: boolean) => (isActive && !isMenuOpen ? 'page' : undefined);
  const close = () => setMobileMenu(false);

  return (
    <nav className="bottom-bar" aria-label="Skróty">
      <Link to="/" onClick={close} aria-current={current(pathname === '/')}>
        <SearchIcon />
        Szukaj
      </Link>
      <button
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        className={isDomain || isMenuOpen ? 'is-current' : undefined}
        onClick={() => setMobileMenu(!isMenuOpen)}
      >
        <BookIcon />
        Dziedziny
      </button>
      <Link to={TAROT_URL} onClick={close} aria-current={current(isTable)}>
        <CardsIcon />
        Tarot
      </Link>
      <Link to="/horoskopy" onClick={close} aria-current={current(pathname === '/horoskopy')}>
        <WheelIcon />
        Horoskopy
      </Link>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={hasSettings}
        onClick={() => {
          close();
          openSettings();
        }}
      >
        <SettingsIcon />
        Ustaw
      </button>
    </nav>
  );
}
