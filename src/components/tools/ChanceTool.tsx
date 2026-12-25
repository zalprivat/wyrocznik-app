import { useState } from 'react';
import {
  atLeastMajors,
  missingSuit,
  oneGivenCard,
  sameRank,
  suitMajority,
} from '../../utils/chance';
import { formatCardsPl } from '../../utils/cardLabels';

const MAX = 15;

function describe(chance: number): string {
  if (chance >= 0.6) return 'zwykła rzecz';
  if (chance >= 0.25) return 'zdarza się często';
  if (chance >= 0.08) return 'warte zauważenia';
  return 'rzadkie, przyjrzyj się';
}

const percent = (chance: number) =>
  chance > 0 && chance < 0.01
    ? 'poniżej 1%'
    : chance > 0.99 && chance < 1
      ? 'ponad 99%'
      : `${Math.round(chance * 100)}%`;

/** Jak często dany układ wychodzi z potasowanej talii. */
export function ChanceTool() {
  const [cards, setCards] = useState(3);
  const half = Math.floor(cards / 2) + 1;
  const rows: Array<[label: string, chance: number]> = [
    ['Przynajmniej jeden Wielki Arkan', atLeastMajors(cards, 1)],
    ...(cards > 1
      ? ([
          ['Większość kart to Wielkie Arkana', atLeastMajors(cards, half)],
          ['Dwie karty o tej samej liczbie', sameRank(cards)],
          ['Większość kart w jednym kolorze', suitMajority(cards)],
          ['Brak któregoś z kolorów', missingSuit(cards)],
        ] as Array<[string, number]>)
      : []),
    ['Jedna konkretna karta', oneGivenCard(cards)],
  ];

  return (
    <div className="tool">
      <div className="diagram-control">
        <label htmlFor="chance-cards">Rozkład: {formatCardsPl(cards)}</label>
        <input
          id="chance-cards"
          type="range"
          min={1}
          max={MAX}
          value={cards}
          onChange={(e) => setCards(Number(e.target.value))}
        />
      </div>
      <dl className="chance-list">
        {rows.map(([label, chance]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="bar-track" aria-hidden="true">
                <span className="bar" style={{ width: `${chance * 100}%` }} />
              </span>
              <span className="bar-value">{percent(chance)}</span>
              <span className="note">{describe(chance)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="note">
        Liczone dla pełnej talii siedemdziesięciu ośmiu kart. Średnio Wielkie Arkana stanowią 28% kart.
      </p>
    </div>
  );
}
