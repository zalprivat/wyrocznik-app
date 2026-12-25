import { Link } from 'react-router-dom';
import { ROMAN } from '../../data/astrology/basics';

export const BACK = { backTo: '/astrologia?dzial=horoskopy', backLabel: 'Wróć do horoskopów' };

export function HouseLink({ house }: { house: number }) {
  return (
    <Link to={`/astrologia/dom/${house}`} state={BACK} className="text-link">
      Dom {ROMAN[house - 1]}
    </Link>
  );
}

/** Domy wymagają godziny; reszta strony działa bez nich. */
export function NoHouses() {
  return (
    <p className="note">
      Bez godziny urodzenia nie da się wyznaczyć domów. Uzupełnij ją w ustawieniach, jeśli uda ci
      się ją ustalić.
    </p>
  );
}

export const Source = ({ children }: { children: string }) => (
  <p className="note">Na podstawie: {children}</p>
);
