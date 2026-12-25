import { useSyncExternalStore } from 'react';

/** Ustawienia zapisywane na urządzeniu i panel, w którym się je zmienia. */

const KEYS = {
  /** Podsumowanie rozkładu bez pytania, gdy wszystkie karty są odkryte. */
  autoSummary: 'arkana_ai_auto',
  ghost: 'arkana_agent',
  nudges: 'arkana_agent_nudges',
  /** Rozwijanie zaznaczonego tekstu w dymku. */
  explain: 'arkana_agent_explain',
  daily: 'arkana_daily_tip',
} as const;
export type Setting = keyof typeof KEYS;
export type SettingsSection = 'top' | 'birth' | 'other';

const DEFAULTS: Record<Setting, boolean> = { autoSummary: false, ghost: true, nudges: true, explain: true, daily: true };

function read(name: Setting): boolean {
  try {
    const saved = localStorage.getItem(KEYS[name]);
    return saved === null ? DEFAULTS[name] : saved === '1';
  } catch {
    return DEFAULTS[name];
  }
}

const values: Record<Setting, boolean> = {
  autoSummary: read('autoSummary'),
  ghost: read('ghost'),
  nudges: read('nudges'),
  explain: read('explain'),
  daily: read('daily'),
};
let isOpen = false;
/** Część panelu, od której zaczyna się po otwarciu. */
let section: SettingsSection = 'top';
/** Kody ostatniego nieudanego pytania; panel pokazuje je obok testu połączenia. */
let problem: string[] = [];

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useSetting = (name: Setting) => useSyncExternalStore(subscribe, () => values[name]);

export function changeSetting(name: Setting, on: boolean) {
  values[name] = on;
  try {
    localStorage.setItem(KEYS[name], on ? '1' : '0');
  } catch {
    // Bez pamięci przeglądarki wybór działa do zamknięcia strony.
  }
  notify();
}

export const useSettingsOpen = () => useSyncExternalStore(subscribe, () => isOpen);
export const openedSection = () => section;
export const useLastProblem = () => useSyncExternalStore(subscribe, () => problem);

export function openSettings(codes: string[] = [], start: SettingsSection = 'top') {
  section = start;
  isOpen = true;
  problem = codes;
  notify();
}

export function closeSettings() {
  isOpen = false;
  notify();
}
