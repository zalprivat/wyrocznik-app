import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CARDS_BY_SLUG } from '../data';
import { isInTab, MENU, type MenuItem, type MenuTab } from '../data/menu';
import { collageArt } from '../utils/collageArt';

const OPEN_DELAY = 120;
const CLOSE_DELAY = 260;
const FROM_MENU = { fromMenu: true };

function useCurrentUrl(): string {
  const { pathname, search } = useLocation();
  return pathname + search;
}

function ItemLink({ item, current }: { item: MenuItem; current: string }) {
  return (
    <Link
      to={item.to}
      state={FROM_MENU}
      className="menu-item"
      aria-current={item.to === current ? 'page' : undefined}
    >
      {item.mark && <span className="menu-mark">{item.mark}</span>}
      <span>
        {item.label}
        {item.suffix && <span className="sr-only"> {item.suffix}</span>}
        {item.note && <span className="menu-note"> {item.note}</span>}
      </span>
    </Link>
  );
}

/** Rozwijane panele na szerokim ekranie: kategorie po lewej, wszystkie pozycje po prawej. */
export function MegaMenu() {
  const [open, setOpen] = useState<{ id: string; instant: boolean } | null>(null);
  const timer = useRef(0);
  const touched = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const { key, pathname } = useLocation();
  const current = useCurrentUrl();
  const isOpen = open !== null;

  function show(id: string | null) {
    window.clearTimeout(timer.current);
    // Przejście między zakładkami podmienia treść od razu; animuje się tylko pierwsze otwarcie.
    setOpen((prev) => (id === null ? null : prev?.id === id ? prev : { id, instant: !!prev }));
  }

  function schedule(id: string | null) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(id), id === null ? CLOSE_DELAY : OPEN_DELAY);
  }

  useEffect(() => {
    window.clearTimeout(timer.current);
    setOpen(null);
  }, [key]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      const nav = navRef.current;
      if (nav?.contains(document.activeElement)) {
        nav.querySelector<HTMLElement>('.nav-expand[aria-expanded="true"]')?.focus();
      }
      show(null);
    }
    function onPress(e: globalThis.PointerEvent) {
      if (!navRef.current?.contains(e.target as Node)) show(null);
    }
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPress);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPress);
    };
  }, [isOpen]);

  function hover(e: PointerEvent, id: string | null) {
    if (e.pointerType === 'mouse') schedule(id);
  }

  function onBlur(e: FocusEvent) {
    // Bez nowego celu fokus znika np. po kliknięciu w puste miejsce panelu.
    if (e.relatedTarget && !navRef.current?.contains(e.relatedTarget)) show(null);
  }

  return (
    <nav
      ref={navRef}
      className="main-nav"
      aria-label="Główna nawigacja"
      onBlur={onBlur}
      onPointerLeave={(e) => hover(e, null)}
    >
      <ul>
        <li onPointerEnter={(e) => hover(e, null)}>
          <NavLink to="/" end id="nav-tab-search" className="nav-link">
            Wyszukiwarka
          </NavLink>
        </li>
        {MENU.map((tab) => {
          const expanded = open?.id === tab.id;
          const isActive = isInTab(tab, pathname);
          return (
            <li key={tab.id} className={expanded ? 'is-open' : undefined}>
              <span
                className="nav-entry"
                onPointerEnter={(e) => hover(e, tab.id)}
                onPointerDown={(e) => {
                  touched.current = e.pointerType !== 'mouse';
                }}
              >
                <Link
                  to={tab.to}
                  id={`nav-tab-${tab.id}`}
                  className={isActive ? 'nav-link active' : 'nav-link'}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    // Dotyk nie zna najechania, więc pierwsze stuknięcie otwiera panel.
                    if (touched.current && !expanded) {
                      e.preventDefault();
                      show(tab.id);
                    }
                    touched.current = false;
                  }}
                >
                  {tab.label}
                </Link>
                <button
                  type="button"
                  className="nav-expand"
                  aria-expanded={expanded}
                  aria-controls={`mega-${tab.id}`}
                  aria-label={`Pokaż menu: ${tab.label}`}
                  onClick={() => show(expanded ? null : tab.id)}
                >
                  <Chevron />
                </button>
              </span>
              {expanded && (
                <Panel
                  tab={tab}
                  current={current}
                  instant={open.instant}
                  onEnter={() => window.clearTimeout(timer.current)}
                />
              )}
            </li>
          );
        })}
      </ul>
      {isOpen && <div className="mega-scrim" aria-hidden="true" onPointerEnter={() => schedule(null)} />}
    </nav>
  );
}

interface PanelProps {
  tab: MenuTab;
  current: string;
  instant: boolean;
  onEnter: () => void;
}

function Panel({ tab, current, instant, onEnter }: PanelProps) {
  return (
    <div
      id={`mega-${tab.id}`}
      className={`mega mega-${tab.id}${instant ? ' is-instant' : ''}`}
      onPointerEnter={onEnter}
    >
      <div className="mega-sections">
        <Link to={tab.to} state={FROM_MENU} className="mega-title">
          {tab.all}
        </Link>
        <ul>
          {tab.sections.map((section) => (
            <li key={section.label}>
              <Link
                to={section.to}
                state={FROM_MENU}
                className="mega-section"
                aria-current={section.to === current ? 'page' : undefined}
              >
                <img src={CARDS_BY_SLUG[section.card].image} alt="" width={300} height={500} />
                <span>
                  <span className="mega-section-name">{section.label}</span>
                  <span className="menu-note">{section.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mega-body">
        <p className="mega-title">{tab.itemsTitle}</p>
        <div className="mega-groups">
          {tab.sections.map(
            (section, i) =>
              section.items && (
                <div key={section.label} className="mega-group">
                  <p className="mega-group-name" id={`mega-${tab.id}-${i}`}>
                    {section.label}
                  </p>
                  <ul aria-labelledby={`mega-${tab.id}-${i}`}>
                    {section.items.map((item) => (
                      <li key={item.to}>
                        <ItemLink item={item} current={current} />
                      </li>
                    ))}
                  </ul>
                </div>
              )
          )}
        </div>
        <Link to={tab.feature.to} state={FROM_MENU} className="mega-feature">
          <img src={collageArt(tab.feature.art)} alt="" />
          <span>
            <span className="mega-section-name">{tab.feature.title}</span>
            <span className="menu-note">{tab.feature.text}</span>
          </span>
        </Link>
      </div>
    </div>
  );
}

/** Ta sama treść na wąskim ekranie: zakładka rozwija kategorie, a kategoria swoje pozycje. */
export function MobileMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const current = useCurrentUrl();
  const { pathname } = useLocation();
  const [openTab, setOpenTab] = useState<string | null>(
    () => MENU.find((tab) => isInTab(tab, pathname))?.id ?? null
  );
  return (
    <ul className="mobile-tabs">
      <li>
        <NavLink to="/" end className="mobile-menu-link" onClick={onNavigate}>
          Wyszukiwarka
        </NavLink>
      </li>
      {MENU.map((tab) => {
        const expanded = openTab === tab.id;
        return (
          <li key={tab.id}>
            <button
              type="button"
              className={`mobile-menu-link${isInTab(tab, pathname) ? ' active' : ''}`}
              aria-expanded={expanded}
              onClick={() => setOpenTab(expanded ? null : tab.id)}
            >
              {tab.label}
              <Chevron />
            </button>
            {expanded && (
              <ul className="mobile-sections">
                <li>
                  <Link to={tab.to} state={FROM_MENU} className="mobile-section" onClick={onNavigate}>
                    {tab.all}
                  </Link>
                </li>
                {tab.sections.map((section) => (
                  <li key={section.label}>
                    {section.items ? (
                      <details>
                        <summary className="mobile-section">
                          {section.label}
                          <Chevron />
                        </summary>
                        <ul className="mobile-items">
                          <li>
                            <ItemLink
                              item={{ to: section.to, label: 'Cały dział' }}
                              current={current}
                            />
                          </li>
                          {section.items.map((item) => (
                            <li key={item.to}>
                              <ItemLink item={item} current={current} />
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        to={section.to}
                        state={FROM_MENU}
                        className="mobile-section"
                        onClick={onNavigate}
                      >
                        {section.label}
                      </Link>
                    )}
                  </li>
                ))}
                <li>
                  <Link
                    to={tab.feature.to}
                    state={FROM_MENU}
                    className="mobile-section"
                    onClick={onNavigate}
                  >
                    {tab.feature.title}
                  </Link>
                </li>
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" className="menu-chevron" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}
