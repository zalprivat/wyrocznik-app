import { useEffect, useRef, type RefObject } from 'react';
import { isIos } from '../utils/platform';

/** Tyle trzeba przeciągnąć w dół, żeby arkusz się zamknął; szybki ruch zamyka go wcześniej. */
const CLOSE_AT = 110;
const FLICK = 0.5;

/** Na iPhonie arkusz wysunięty z dołu zamyka się przeciągnięciem za nagłówek (`data-grab`). */
export function useSheetDrag(sheet: RefObject<HTMLElement | null>, isOpen: boolean, onClose: () => void) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const box = sheet.current;
    if (!isIos || !isOpen || !box) return;
    let start: { y: number; time: number } | null = null;
    let shift = 0;

    function onStart(e: TouchEvent) {
      const target = e.target as Element;
      const isSheet = window.matchMedia('(max-width: 767px)').matches || box!.id === 'mobile-menu';
      if (!isSheet || e.touches.length > 1 || !target.closest('[data-grab]') || target.closest('button, a')) return;
      start = { y: e.touches[0].clientY, time: e.timeStamp };
      shift = 0;
      box!.style.transition = 'none';
    }
    function onMove(e: TouchEvent) {
      if (!start) return;
      e.preventDefault();
      shift = Math.max(0, e.touches[0].clientY - start.y);
      box!.style.transform = `translateY(${shift}px)`;
    }
    function onEnd(e: TouchEvent) {
      if (!start) return;
      const speed = shift / Math.max(1, e.timeStamp - start.time);
      start = null;
      box!.style.transition = '';
      if (e.type === 'touchend' && (shift > CLOSE_AT || (shift > 24 && speed > FLICK))) close.current();
      else box!.style.transform = '';
    }

    box.addEventListener('touchstart', onStart, { passive: true });
    box.addEventListener('touchmove', onMove, { passive: false });
    box.addEventListener('touchend', onEnd);
    box.addEventListener('touchcancel', onEnd);
    return () => {
      box.removeEventListener('touchstart', onStart);
      box.removeEventListener('touchmove', onMove);
      box.removeEventListener('touchend', onEnd);
      box.removeEventListener('touchcancel', onEnd);
    };
  }, [sheet, isOpen]);
}
