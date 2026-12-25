import { useState } from 'react';
import { CARDS_BY_SLUG } from '../../data';
import { SIMILAR_CARDS } from '../../data/learning';
import { CardLink } from '../CardLink';

/** Dwie karty obok siebie: co je łączy i czym się różnią. */
export function SimilarCards() {
  const [index, setIndex] = useState(0);
  const pair = SIMILAR_CARDS[index];
  const cards = pair.slugs.map((slug) => CARDS_BY_SLUG[slug]);
  const step = (by: number) =>
    setIndex((index + by + SIMILAR_CARDS.length) % SIMILAR_CARDS.length);

  return (
    <div className="tool">
      <div className="diagram-controls">
        <div className="diagram-control">
          <label htmlFor="similar-pair">Para kart</label>
          <select
            id="similar-pair"
            className="field"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {SIMILAR_CARDS.map(({ slugs }, i) => (
              <option key={slugs.join()} value={i}>
                {slugs.map((slug) => CARDS_BY_SLUG[slug].name).join(' i ')}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="text-btn" onClick={() => step(-1)}>
          Poprzednia
        </button>
        <button type="button" className="text-btn" onClick={() => step(1)}>
          Następna
        </button>
      </div>
      <p>{pair.common}</p>
      <div className="similar-cards" aria-live="polite">
        {cards.map((card, i) => (
          <div key={card.slug}>
            <CardLink
              to={`/karta/${card.slug}`}
              state={{
                fromSearch: '/wiedza?dzial=cwiczenia&rozdzial=podobne-karty',
                fromLabel: 'Wróć do podobnych kart',
              }}
            >
              <img src={card.image} alt="" className="card-img" />
              <span className="sr-only">Zobacz kartę {card.name}</span>
            </CardLink>
            <h3 className="serif-title">{card.name}</h3>
            <p>{pair.only[i]}</p>
          </div>
        ))}
      </div>
      <p>
        <strong>Pytanie, które je rozdziela.</strong> {pair.question}
      </p>
    </div>
  );
}
