import { useSyncExternalStore } from 'react';

/** Menu dziedzin na wąskim ekranie; otwiera je nagłówek albo dolny pasek. */
let isOpen = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useMobileMenu = () => useSyncExternalStore(subscribe, () => isOpen);

export function setMobileMenu(open: boolean) {
  if (open === isOpen) return;
  isOpen = open;
  listeners.forEach((listener) => listener());
}
