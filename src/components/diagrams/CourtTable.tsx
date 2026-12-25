import { useState } from 'react';
import { ALL_CARDS } from '../../data';
import { COURT_RANKS, COURT_ROLES, COURT_SUITS, DOUBLE_ELEMENT } from '../../data/courtRoles';
import { ELEMENT_PAIRS } from '../../data/elementPairs';
import { CardLink } from '../CardLink';
import { DiagramPanel } from './DiagramPanel';

const courtAt = (suit: string, number: number) =>
  ALL_CARDS.find((card) => card.suit === suit && card.number === number)!;

/** Szesnaście kart dworskich; wiersz mówi, co figura robi, a kolumna, na jakim polu. */
export function CourtTable() {
  const [slug, setSlug] = useState('paz-bulaw');
  const card = ALL_CARDS.find((item) => item.slug === slug)!;
  const rank = COURT_RANKS.find(({ number }) => number === card.number)!;
  const suit = COURT_SUITS.find((item) => item.suit === card.suit)!;
  const role = COURT_ROLES[slug];
  const pair = ELEMENT_PAIRS.find(
    ({ pair: [a, b] }) =>
      (a === rank.element && b === suit.element) || (b === rank.element && a === suit.element)
  );

  return (
    <div className="diagram">
      <table className="diagram-figure number-grid court-grid">
        <caption className="sr-only">Karty dworskie. Wybierz kartę, aby zobaczyć jej rolę.</caption>
        <thead>
          <tr>
            <td />
            {COURT_SUITS.map(({ suit: id, label }) => (
              <th key={id} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COURT_RANKS.map(({ number, label }) => (
            <tr key={number}>
              <th scope="row">{label}</th>
              {COURT_SUITS.map(({ suit: id }) => {
                const item = courtAt(id, number);
                const isLit = item.slug === slug;
                return (
                  <td key={id}>
                    <button
                      type="button"
                      className={isLit ? 'grid-card is-lit' : 'grid-card'}
                      aria-pressed={isLit}
                      aria-label={item.name}
                      onClick={() => setSlug(item.slug)}
                    >
                      <img src={item.image} alt="" loading="lazy" className="card-img" />
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <DiagramPanel choice={slug}>
        <h3 className="serif-title">{card.name}</h3>
        <p className="note">
          {rank.role}. {rank.element} figury, {suit.element} koloru.
        </p>
        <dl className="definitions is-stacked">
          <div>
            <dt>Jako część ciebie</dt>
            <dd>{role.self}</dd>
          </div>
          <div>
            <dt>Jako sytuacja</dt>
            <dd>{role.situation}</dd>
          </div>
          <div>
            <dt>W nadmiarze</dt>
            <dd>{role.excess}</dd>
          </div>
          <div>
            <dt>Dewiza</dt>
            <dd>„{role.motto.replace(/\.$/, '')}”</dd>
          </div>
          <div>
            <dt>Żywioły</dt>
            <dd>
              {pair
                ? `${pair.pair.join(' i ')} ${pair.relation === 'neutralne' ? 'są wobec siebie neutralne' : pair.relation}. ${pair.text}`
                : DOUBLE_ELEMENT[rank.element]}
            </dd>
          </div>
        </dl>
        <CardLink
          to={`/karta/${slug}`}
          state={{
            fromSearch: '/wiedza?dzial=czytanie&rozdzial=dworskie',
            fromLabel: 'Wróć do kart dworskich',
          }}
          className="text-link"
        >
          Pełny opis karty
        </CardLink>
      </DiagramPanel>
    </div>
  );
}
