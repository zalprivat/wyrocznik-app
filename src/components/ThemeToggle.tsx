import { useSyncExternalStore } from 'react';
import { chooseTheme, currentTheme, subscribeTheme } from '../utils/theme';

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeTheme, currentTheme) === 'dark';
  const label = isDark ? 'Włącz tryb jasny' : 'Włącz tryb ciemny';
  return (
    <button
      type="button"
      id="theme-toggle"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => chooseTheme(isDark ? 'light' : 'dark')}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        )}
      </svg>
    </button>
  );
}
