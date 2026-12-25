import { Link } from 'react-router-dom';
import { ALL_CARDS } from '../../data';
import { getNumberEntry } from '../../data/numerology';
import { SUIT_PATHS } from '../../data/suitPaths';
import { useUrlChoice } from '../../hooks/useUrlChoice';
import { CardLink } from '../CardLink';
import { DiagramPanel } from './DiagramPanel';

const VALUES = Array.from({ length: 10 }, (_, i) => i + 1);
const cardAt = (suit: string, number: number) =>
  ALL_CARDS.find((card) => card.suit === suit && card.number === number)!;

/** Czterdzieści kart liczbowych; wiersz opowiada o liczbie, a kolumna o drodze koloru. */
export function NumberGrid() {
  const [requested, choose] = useUrlChoice('wybor');
  const path = SUIT_PATHS.find(({ suit }) => suit === requested);
  const number = path ? null : VALUES.includes(Number(requested)) ? Number(requested) : 1;
  const entry = number ? getNumberEntry(number)! : undefined;
  const back = {
    fromSearch: `/numerologia?dzial=siatka&wybor=${path?.suit ?? number}`,
    fromLabel: 'Wróć do siatki kart',
  };
  const cards = path
    ? VALUES.map((value) => cardAt(path.suit, value))
    : SUIT_PATHS.map(({ suit }) => cardAt(suit, number!));

  return (
    <section className="container diagram" aria-label="Siatka liczb i kolorów">
      <table className="diagram-figure number-grid">
        <caption className="sr-only">
          Karty od asa do dziesiątki w czterech kolorach. Nagłówki wierszy i kolumn otwierają omówienie.
        </caption>
        <thead>
          <tr>
            <td />
            {SUIT_PATHS.map(({ suit, label }) => (
              <th key={suit} scope="col">
                <button type="button" aria-pressed={path?.suit === suit} onClick={() => choose(suit)}>
                  {label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {VALUES.map((value) => (
            <tr key={value}>
              <th scope="row">
                <button
                  type="button"
                  className="number-figure"
                  aria-pressed={number === value}
                  aria-label={`Liczba ${value}`}
                  onClick={() => choose(String(value))}
                >
                  {value}
                </button>
              </th>
              {SUIT_PATHS.map(({ suit }) => {
                const card = cardAt(suit, value);
                return (
                  <td key={suit}>
                    <CardLink
                      to={`/karta/${card.slug}`}
                      state={back}
                      aria-label={card.name}
                      title={card.name}
                      className={cards.includes(card) ? 'grid-card is-lit' : 'grid-card'}
                    >
                      <img src={card.image} alt="" loading="lazy" className="card-img" />
                    </CardLink>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <DiagramPanel choice={path?.suit ?? String(number)}>
        {path && (
          <>
            <p className="note">Od asa do dziesiątki</p>
            <h2 className="section-title">{path.label}</h2>
            <p>{path.text}</p>
          </>
        )}
        {entry && (
          <>
            <p className="note">Liczba {entry.value} w czterech kolorach</p>
            <h2 className="section-title">{entry.theme}</h2>
            <p>{entry.suits}</p>
          </>
        )}
        <dl className="definitions is-tight">
          {cards.map((card) => (
            <div key={card.id}>
              <dt>
                <Link to={`/karta/${card.slug}`} state={back} className="text-link">
                  {card.name}
                </Link>
              </dt>
              <dd>{card.keywords.upright.slice(0, 2).join(', ').toLowerCase()}</dd>
            </div>
          ))}
        </dl>
        {entry && (
          <Link to={`/numerologia/${entry.value}`} className="text-link">
            Poznaj liczbę {entry.value}
          </Link>
        )}
      </DiagramPanel>
    </section>
  );
}
