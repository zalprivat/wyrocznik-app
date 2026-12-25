import type { ReactNode } from 'react';

const icon = (shape: ReactNode) =>
  function Icon() {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {shape}
      </svg>
    );
  };

export const CloseIcon = icon(<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />);
export const SendIcon = icon(<path d="M12 19V5.5M6 11.5l6-6 6 6" />);
export const StopIcon = icon(<rect x="7.5" y="7.5" width="9" height="9" rx="1.5" fill="currentColor" />);
export const RestartIcon = icon(<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4.5v3.4h3.4" />);
/** Trzy suwaki. */
export const SettingsIcon = icon(
  <>
    <path d="M4 7h8M17 7h3M4 17h3M12 17h8" />
    <circle cx="14.5" cy="7" r="2.5" />
    <circle cx="9.5" cy="17" r="2.5" />
  </>
);
