import { useSyncExternalStore } from 'react';

const EMPTY = {
  day: '',
  month: '',
  year: '',
  hour: '',
  minute: '',
  unknownTime: false,
  city: 'Warszawa',
  latitude: '',
  longitude: '',
  timeZone: 'Europe/Warsaw',
  houseSystem: 'placidus' as 'placidus' | 'znaki',
};
export type BirthMemory = typeof EMPTY;

const STORAGE_KEY = 'arkana_birth';
const FIELDS = Object.keys(EMPTY) as Array<keyof BirthMemory>;

function read(): BirthMemory | null {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as BirthMemory | null;
    if (!raw || FIELDS.some((name) => typeof raw[name] !== typeof EMPTY[name])) return null;
    return raw;
  } catch {
    return null;
  }
}

/** Dane z ustawień, zapisane na stałe na urządzeniu. */
let saved = read();
/**
 * Dane w kalkulatorach. Zaczynają od zapisanych, ale można wpisać cudze, nie tracąc swoich;
 * takie zmiany znikają po zamknięciu aplikacji.
 */
let current: BirthMemory = saved ?? EMPTY;

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useBirth = () => useSyncExternalStore(subscribe, () => current);
export const useSavedBirth = () => useSyncExternalStore(subscribe, () => saved);

export const isSameBirth = (a: BirthMemory, b: BirthMemory) =>
  FIELDS.every((name) => a[name] === b[name]);

export function rememberBirth(changes: Partial<BirthMemory>) {
  current = { ...current, ...changes };
  notify();
}

/** Zapisuje na stałe; od razu korzystają z tego także kalkulatory. */
export function saveBirth(changes: Partial<BirthMemory>) {
  saved = { ...(saved ?? EMPTY), ...changes };
  current = saved;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Bez pamięci przeglądarki dane działają do zamknięcia strony.
  }
  notify();
}

export function restoreBirth() {
  current = saved ?? EMPTY;
  notify();
}

export function forgetBirth() {
  saved = null;
  current = EMPTY;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  notify();
}

export const EMPTY_BIRTH: Readonly<BirthMemory> = EMPTY;
