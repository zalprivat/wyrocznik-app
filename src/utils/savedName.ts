import { useSyncExternalStore } from 'react';

/** Imię do obliczeń, zapisane na urządzeniu na wyraźną prośbę. */
const KEY = 'arkana_name';

let saved = '';
try {
  saved = localStorage.getItem(KEY) ?? '';
} catch {
  // Bez pamięci przeglądarki pole zaczyna od pustego.
}

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useSavedName = () => useSyncExternalStore(subscribe, () => saved);

export function saveName(name: string) {
  saved = name;
  try {
    if (name) localStorage.setItem(KEY, name);
    else localStorage.removeItem(KEY);
  } catch {
    // Imię działa wtedy do zamknięcia strony.
  }
  listeners.forEach((listener) => listener());
}
