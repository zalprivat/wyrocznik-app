import { Fragment } from 'react';

/** Nadtytuł; kolejne części dzieli cienka pozioma linia. */
export function Eyebrow({ parts }: { parts: string[] }) {
  return (
    <p className="eyebrow">
      {parts.map((part, idx) => (
        <Fragment key={part}>
          {idx > 0 && <span className="eyebrow-line" aria-hidden="true" />}
          {idx > 0 && <span className="sr-only">, </span>}
          {part}
        </Fragment>
      ))}
    </p>
  );
}
