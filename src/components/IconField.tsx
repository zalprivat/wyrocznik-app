import type { ReactNode } from 'react';

type FieldIconKind = 'search' | 'write';

/** Lupa albo ołówek, narysowane pionowo; w pustym, aktywnym polu zwężają się w kreskę kursora. */
export function FieldIcon({ kind }: { kind: FieldIconKind }) {
  return (
    <svg
      className={`field-icon is-${kind}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g>
        {kind === 'search' ? (
          <>
            <circle cx="12" cy="8.5" r="5.75" />
            <path d="M12 14.25v7" />
          </>
        ) : (
          <path d="M9.25 4.25a1.5 1.5 0 0 1 1.5-1.5h2.5a1.5 1.5 0 0 1 1.5 1.5V16.5L12 21.25L9.25 16.5ZM9.25 6.75h5.5" />
        )}
      </g>
    </svg>
  );
}

interface IconFieldProps {
  kind: FieldIconKind;
  className?: string;
  children: ReactNode;
}

/** Pole z ikoną; pole w środku musi mieć placeholder, bo po nim styl poznaje, że jest puste. */
export function IconField({ kind, className, children }: IconFieldProps) {
  return (
    <div className={className ? `icon-field ${className}` : 'icon-field'}>
      <FieldIcon kind={kind} />
      {children}
    </div>
  );
}
