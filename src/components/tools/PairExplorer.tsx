import { useState } from 'react';
import { ALL_CARDS, CARDS_BY_SLUG } from '../../data';
import { shuffled } from '../../utils/deviceMemory';
import { evaluateElementalDignity } from '../../utils/spreadAnalysis';
import { compareCards } from '../../utils/spreadInsights';
import { CardSelect } from '../CardSelect';

/** Dowolne dwie karty talii i to, co je łączy. */
export function PairExplorer() {
  const [slugs, setSlugs] = useState<[string, string]>(['9-pustelnik', 'trojka-kielichow']);
  const [a, b] = slugs.map((slug) => CARDS_BY_SLUG[slug]);
  const isSame = a === b;
  const dignity = evaluateElementalDignity(a, b);
  const rows = compareCards({ card: a, isReversed: false }, { card: b, isReversed: false });

  return (
    <div className="tool">
      <div className="diagram-controls">
        <CardSelect id="pair-first" label="Pierwsza karta" value={slugs[0]} onChange={(slug) => setSlugs([slug, slugs[1]])} />
        <CardSelect id="pair-second" label="Druga karta" value={slugs[1]} onChange={(slug) => setSlugs([slugs[0], slug])} />
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            const [first, second] = shuffled(ALL_CARDS);
            setSlugs([first.slug, second.slug]);
          }}
        >
          Wylosuj parę
        </button>
      </div>
      <div className="pair-layout">
        <div className="pair-cards">
          {[a, b].map((card, i) => (
            <img key={i} src={card.image} alt={card.name} className="card-img" />
          ))}
        </div>
        {isSame ? (
          <p>To ta sama karta. Wybierz inną po jednej ze stron.</p>
        ) : (
          <dl className="definitions is-stacked" aria-live="polite">
            <div>
              <dt>Żywioły</dt>
              <dd>
                <strong>{dignity.title}</strong>
                <p>{dignity.explanation}</p>
              </dd>
            </div>
            {rows.map((row) => (
              <div key={row.term}>
                <dt>{row.term}</dt>
                <dd>{row.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
