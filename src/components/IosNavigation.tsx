import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { tarotUrl } from '../utils/tarotUrl';
import { ChevronLeftIcon } from './icons';

/** Główne miejsca dolnego paska; z nich nie ma dokąd wracać. */
const ROOTS = ['/', '/tarot', '/horoskopy'];

/** Dokąd wrócić, gdy stronę otwarto wprost z odnośnika. */
function parentOf(pathname: string): string {
  const [, section, page] = pathname.split('/');
  if (section === 'karta') return tarotUrl('karty');
  if (section === 'symbole') return tarotUrl('symbole');
  if (section === 'rozklady') return tarotUrl('rozklady');
  return page ? `/${section}` : '/';
}

export function useHasBack() {
  return !ROOTS.includes(useLocation().pathname);
}

export function IosBack() {
  const { key, pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className="ios-back"
      onClick={() => (key === 'default' ? navigate(parentOf(pathname), { replace: true }) : navigate(-1))}
    >
      <ChevronLeftIcon />
      Wróć
    </button>
  );
}

/** Tytuł strony wchodzi do nagłówka, gdy duży tytuł zniknie pod nim przy przewijaniu. */
export function IosTitle() {
  const { pathname, search } = useLocation();
  const [title, setTitle] = useState('');

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const heading = document.querySelector<HTMLElement>('main h1');
      const bar = document.querySelector('.site-header');
      const isGone = heading && bar && heading.getBoundingClientRect().bottom < bar.getBoundingClientRect().bottom;
      setTitle(isGone ? heading.innerText.trim() : '');
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, [pathname, search]);

  // Czytnik ekranu ma już ten tytuł w treści strony.
  return (
    <span className={title ? 'ios-title is-shown' : 'ios-title'} aria-hidden="true">
      {title}
    </span>
  );
}
