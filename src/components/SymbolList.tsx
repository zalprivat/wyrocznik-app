import { Link } from 'react-router-dom';
import { SymbolThumb } from './SymbolThumb';
import type { TarotSymbol } from '../types/symbols';

export function SymbolList({ symbols }: { symbols: TarotSymbol[] }) {
  return (
    <ul className="symbol-list">
      {symbols.map((symbol) => (
        <li key={symbol.id}>
          <Link to={`/symbole/${symbol.id}`} className="symbol-tile">
            <SymbolThumb symbolId={symbol.id} />
            <span className="symbol-entry">
              <span className="symbol-entry-name">{symbol.name}</span>
              <span className="note">{symbol.lead}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
