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
export const ChevronLeftIcon = icon(<path d="M14.5 6l-6 6 6 6" />);
export const ChevronRightIcon = icon(<path d="M9.5 6l6 6-6 6" />);
export const SearchIcon = icon(
  <>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="M15 15l5 5" />
  </>
);
/** Otwarta książka: działy wiedzy. */
export const BookIcon = icon(
  <path d="M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5M12 6.5C14 5 17 4.6 20 5v13c-3-.4-6 0-8 1.5M12 6.5v13" />
);
/** Dwie karty. */
export const CardsIcon = icon(
  <>
    <rect x="9.5" y="5" width="9.5" height="15" rx="1.5" />
    <path d="M7 7.5l-2.6.7 2.9 11.6" />
  </>
);
/** Koło horoskopu. */
export const WheelIcon = icon(
  <>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 4v4.5M12 15.5V20M4 12h4.5M15.5 12H20" />
  </>
);
