import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Doprowadza odnośnik z menu do celu: do rozdziału z parametru `rozdzial` albo na górę strony.
 * Musi stać za trasami, żeby zadziałać po ich własnym przewinięciu.
 */
export function MenuLanding() {
  const { key, search, state } = useLocation();
  const action = useNavigationType();

  useEffect(() => {
    const chapter = new URLSearchParams(search).get('rozdzial');
    const target = chapter && document.getElementById(chapter);
    if (target) {
      // Odnośnik do rozdziału ma pokazać jego treść, a nie sam nagłówek.
      const more = target.parentElement?.querySelector<HTMLDetailsElement>(':scope > .stack > .chapter-more');
      if (more) more.open = true;
      target.classList.add('menu-target');
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else if (action !== 'POP' && (state as { fromMenu?: boolean } | null)?.fromMenu) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    // Liczy się samo przejście: ten sam odnośnik wybrany drugi raz też ma zaprowadzić do celu.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [key, search]);

  return null;
}
