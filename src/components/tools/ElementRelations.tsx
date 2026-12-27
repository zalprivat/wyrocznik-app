import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CARDS_BY_SLUG } from '../../data';
import { ELEMENT_PAIRS, type ElementName } from '../../data/elementPairs';
import type { TarotCard } from '../../types/tarot';
import { CardSelect } from '../CardSelect';

const elementOf = (card: TarotCard) => card.esotericCorrespondences.primaryElement as ElementName;

/** Jak żywioł karty układa się z pozostałymi, a po wyborze drugiej karty: jak grają razem. */
export function ElementRelations({ card }: { card: TarotCard }) {
  const [otherSlug, setOtherSlug] = useState('');
  const other = CARDS_BY_SLUG[otherSlug];
  const own = elementOf(card);
  const relations = ELEMENT_PAIRS.filter(({ pair }) => pair.includes(own)).map((item) => ({
    ...item,
    element: item.pair.find((name) => name !== own)!,
  }));
  const shown = other ? relations.filter(({ element }) => element === elementOf(other)) : relations;

  return (
    <div className="text-block">
      <CardSelect
        id="element-compare"
        label="Sprawdź z drugą kartą"
        value={otherSlug}
        onChange={setOtherSlug}
        emptyLabel="Wszystkie żywioły"
      />
      <dl className="definitions is-tight" aria-live="polite">
        {other && shown.length === 0 && (
          <div>
            <dt>{own} i {own}</dt>
            <dd>
              Wspólny żywioł
              <span className="definition-sub">
                Obie karty mówią o tym samym obszarze, więc ich temat wybrzmiewa mocniej.
              </span>
            </dd>
          </div>
        )}
        {shown.map(({ element, relation, text }) => (
          <div key={element}>
            <dt>{own} i {element}</dt>
            <dd>
              {relation.charAt(0).toUpperCase() + relation.slice(1)}
              <span className="definition-sub">{text}</span>
            </dd>
          </div>
        ))}
      </dl>
      <Link to="/wiedza?dzial=czytanie" className="text-link">
        Jak czytać żywioły w parach
      </Link>
    </div>
  );
}
