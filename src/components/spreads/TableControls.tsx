import { Link } from 'react-router-dom';
import { CARDS_BY_SLUG } from '../../data';
import { SIGNIFICATORS } from '../../data/significators';
import { DECKS, type DeckId } from '../../utils/deck';
import type { TableState } from '../../utils/readings';

interface TableControlsProps {
  table: TableState;
  /** Karty wybiera się świadomie, więc losowania nie ma. */
  chosen: boolean;
  emptyCount: number;
  hiddenCount: number;
  canUndo: boolean;
  message: string;
  usedSlugs: Set<string>;
  onDraw: (count: number) => void;
  onRevealAll: () => void;
  onUndo: () => void;
  onChange: (changes: Partial<TableState>) => void;
}

export function TableControls({
  table,
  chosen,
  emptyCount,
  hiddenCount,
  canUndo,
  message,
  usedSlugs,
  onDraw,
  onRevealAll,
  onUndo,
  onChange,
}: TableControlsProps) {
  const person = CARDS_BY_SLUG[table.significator];
  return (
    <div className="table-controls">
      {chosen && (
        <p>
          W tym rozkładzie karty wybiera się świadomie. Wskaż miejsce i przejrzyj odkrytą talię.
        </p>
      )}
      <div className="table-actions">
        {!chosen && emptyCount > 0 && (
          <>
            <button type="button" id="draw-card" className="btn" onClick={() => onDraw(1)}>
              Dobierz kartę
            </button>
            {emptyCount > 1 && (
              <button
                type="button"
                id="draw-all"
                className="btn"
                onClick={() => onDraw(emptyCount)}
              >
                Wyłóż pozostałe karty
              </button>
            )}
          </>
        )}
        {hiddenCount > 0 && (
          <button type="button" id="reveal-all" className="btn" onClick={onRevealAll}>
            Odkryj wszystkie
          </button>
        )}
        {canUndo && (
          <button type="button" id="undo-table" className="text-btn" onClick={onUndo}>
            Cofnij
          </button>
        )}
      </div>
      <p id="table-message" className="note" role="status">
        {message}
      </p>

      <details className="table-settings">
        <summary>Ustawienia stołu</summary>
        <div className="settings-grid">
          {!chosen && (
            <div>
              <label htmlFor="table-deck">Talia do losowania</label>
              <select
                id="table-deck"
                className="field"
                value={table.deck}
                onChange={(e) => onChange({ deck: e.target.value as DeckId })}
              >
                {DECKS.map((deck) => (
                  <option key={deck.id} value={deck.id}>
                    {deck.label}
                  </option>
                ))}
              </select>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={table.withReversed}
                  onChange={(e) => onChange({ withReversed: e.target.checked })}
                />
                Losuj też karty odwrócone
              </label>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={table.faceDown}
                  onChange={(e) => onChange({ faceDown: e.target.checked })}
                />
                Kładź karty zakryte
              </label>
            </div>
          )}
          <div>
            <label htmlFor="table-person">Karta osoby według znaku</label>
            <select
              id="table-person"
              className="field"
              value={table.significator}
              onChange={(e) => onChange({ significator: e.target.value })}
            >
              <option value="">Bez karty osoby</option>
              {SIGNIFICATORS.map(({ sign, slug }) => (
                <option
                  key={sign}
                  value={slug}
                  disabled={slug !== table.significator && usedSlugs.has(slug)}
                >
                  {sign}, {CARDS_BY_SLUG[slug].name}
                </option>
              ))}
            </select>
            <p className="note">
              Przedstawia osobę, której dotyczy pytanie. Wyjmuje się ją z talii przed tasowaniem.{' '}
              <Link to="/wiedza?dzial=czytanie" className="text-link">
                Więcej o karcie osoby
              </Link>
            </p>
          </div>
        </div>
      </details>

      {person && (
        <div className="person-card">
          <img src={person.image} alt="" className="card-img" />
          <div className="text-block">
            <p className="note">Karta osoby</p>
            <h2>{person.name}</h2>
            <p>{person.keywords.coreEssence}</p>
          </div>
        </div>
      )}
    </div>
  );
}
