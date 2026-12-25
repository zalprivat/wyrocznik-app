export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'arkana_theme';
const CANVAS: Record<Theme, string> = { light: '#ffffff', dark: '#16101f' };
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function savedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CANVAS[theme]);
}

/** Wybór użytkownika, a bez niego ustawienie systemu, także zmienione w trakcie. */
export function initTheme() {
  const followSystem = () => applyTheme(savedTheme() ?? (systemDark.matches ? 'dark' : 'light'));
  followSystem();
  systemDark.addEventListener('change', followSystem);
}

export function chooseTheme(theme: Theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Bez pamięci przeglądarki wybór działa do zamknięcia strony.
  }
}

/** Powiadamia o każdej zmianie motywu, także systemowej. */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
