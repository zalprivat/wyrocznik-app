import { useState } from 'react';
import { CARDS_BY_SLUG } from '../../data';
import { SIGNIFICATORS } from '../../data/significators';
import { CardLink } from '../CardLink';

/** Karta osoby według znaku zodiaku. */
export function SignificatorFinder() {
  const [slug, setSlug] = useState(SIGNIFICATORS[0].slug);
  const card = CARDS_BY_SLUG[slug];
  return (
    <div className="tool">
      <ul className="choice-list" aria-label="Znak zodiaku">
        {SIGNIFICATORS.map((item) => (
          <li key={item.slug}>
            <button type="button" aria-pressed={item.slug === slug} onClick={() => setSlug(item.slug)}>
              {item.sign}
            </button>
          </li>
        ))}
      </ul>
      <div className="person-card" aria-live="polite">
        <CardLink
          to={`/karta/${slug}`}
          state={{
            fromSearch: '/wiedza?dzial=czytanie&rozdzial=sygnifikator',
            fromLabel: 'Wróć do karty osoby',
          }}
        >
          <img src={card.image} alt="" className="card-img" />
          <span className="sr-only">Zobacz kartę {card.name}</span>
        </CardLink>
        <div className="text-block">
          <h3 className="serif-title">{card.name}</h3>
          <p>{card.contextualInterpretations.personAndPlaces.personProfile}</p>
        </div>
      </div>
    </div>
  );
}
