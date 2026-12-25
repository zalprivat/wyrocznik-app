import { Link } from 'react-router-dom';
import { SPREAD_GUIDES } from '../../data/spreadGuides';
import { getSpreadById } from '../../data/spreads';
import type { TarotSpread } from '../../types/spreads';

export function SpreadGuideSection({ spread }: { spread: TarotSpread }) {
  const guide = SPREAD_GUIDES[spread.id];
  const slotName = (position: number) =>
    spread.slots.find((slot) => slot.position === position)!.label;

  return (
    <section className="container spread-guide" aria-labelledby="guide-heading">
      <h2 id="guide-heading" className="section-title">
        Jak czytać ten rozkład
      </h2>
      <div className="two-columns">
        <div>
          <h3>Kolejność</h3>
          <ol className="numbered-list">
            {guide.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <dl className="definitions">
          <div>
            <dt>Kiedy pomaga</dt>
            <dd>{guide.when}</dd>
          </div>
          <div>
            <dt>Kiedy wybrać inny</dt>
            <dd>
              {guide.instead.text}{' '}
              <Link to={`/rozklady?rozklad=${guide.instead.id}`} className="text-link">
                {getSpreadById(guide.instead.id)!.name}
              </Link>
              .
            </dd>
          </div>
          <div>
            <dt>Dobra praktyka</dt>
            <dd>{guide.tip}</dd>
          </div>
        </dl>
      </div>
      {guide.groups && spread.slots.length > 4 && (
        <details className="table-settings">
          <summary>Z jakich części składa się ten układ</summary>
          <dl className="definitions">
            {guide.groups.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>
                  <p>{group.text}</p>
                  <p className="note">
                    {group.positions.map((n) => `${n}. ${slotName(n)}`).join(', ')}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </section>
  );
}
