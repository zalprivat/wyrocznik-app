import { useState, useSyncExternalStore } from 'react';

/** Bieżący dzień. Zmienia się po północy i po powrocie do aplikacji zostawionej w tle. */
let today = new Date();
const listeners = new Set<() => void>();
let timer = 0;

export const isSameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

function check() {
  const now = new Date();
  if (!isSameDay(now, today)) {
    today = now;
    listeners.forEach((listener) => listener());
  }
  window.clearTimeout(timer);
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
  timer = window.setTimeout(check, midnight.getTime() - now.getTime());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    check();
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', check);
    window.removeEventListener('focus', check);
  };
}

export const useToday = () => useSyncExternalStore(subscribe, () => today);

/** Dzień wybrany na stronie. Bez wyboru podąża za kalendarzem. */
export function useDay() {
  const current = useToday();
  const [picked, setPicked] = useState<Date | null>(null);
  const setDay = (date: Date) => setPicked(isSameDay(date, new Date()) ? null : date);
  return [picked ?? current, setDay] as const;
}
