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

const FIELDS = Object.keys(EMPTY) as Array<keyof BirthMemory>;

function createBirthStore(storageKey: string) {
  function read(): BirthMemory | null {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as BirthMemory | null;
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

  return {
    useCurrent: () => useSyncExternalStore(subscribe, () => current),
    useSaved: () => useSyncExternalStore(subscribe, () => saved),
    remember(changes: Partial<BirthMemory>) {
      current = { ...current, ...changes };
      notify();
    },
    /** Zapisuje na stałe; od razu korzystają z tego także kalkulatory. */
    save(changes: Partial<BirthMemory>) {
      saved = { ...(saved ?? EMPTY), ...changes };
      current = saved;
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
      } catch {
        // Bez pamięci przeglądarki dane działają do zamknięcia strony.
      }
      notify();
    },
    restore() {
      current = saved ?? EMPTY;
      notify();
    },
    forget() {
      saved = null;
      current = EMPTY;
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // ignore storage errors
      }
      notify();
    },
  };
}

export type BirthStore = ReturnType<typeof createBirthStore>;

export const myBirth = createBirthStore('arkana_birth');
/** Druga osoba w porównaniach: partner, przyjaciółka, dziecko. */
export const otherBirth = createBirthStore('arkana_birth_other');

export const isSameBirth = (a: BirthMemory, b: BirthMemory) =>
  FIELDS.every((name) => a[name] === b[name]);

export const EMPTY_BIRTH: Readonly<BirthMemory> = EMPTY;
