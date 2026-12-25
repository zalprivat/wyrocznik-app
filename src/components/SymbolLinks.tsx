import { Link, useLocation } from 'react-router-dom';
import type { TarotCard } from '../types/tarot';
import type { TarotSymbol } from '../types/symbols';

/** Odnośniki do haseł słownika; hasło pamięta, z której karty je otwarto. */
export function SymbolLinks({ symbols, card }: { symbols: TarotSymbol[]; card: TarotCard }) {
  const { pathname, search } = useLocation();
  if (symbols.length === 0) return null;
  return (
    <p className="symbol-links">
      <span className="sr-only">W słowniku symboli: </span>
      {symbols.map((symbol) => (
        <Link
          key={symbol.id}
          to={`/symbole/${symbol.id}`}
          state={{ backTo: pathname + search, backLabel: `Wróć do karty ${card.name}` }}
          className="text-link"
        >
          {symbol.name}
        </Link>
      ))}
    </p>
  );
}
