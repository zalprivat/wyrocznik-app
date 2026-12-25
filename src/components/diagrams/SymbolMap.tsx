import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { TarotCard } from '../../types/tarot';
import { getCardBySlug } from '../../data';
import { getRelatedCards } from '../../utils/symbolMap';
import { CardSelect } from '../CardSelect';
import { DiagramPanel } from './DiagramPanel';

/** Odległość kart i liczników od środka, w procentach szerokości rysunku. */
const CARD_RADIUS = 37;
const COUNT_RADIUS = 20.5;

interface SymbolMapProps {
  center: TarotCard;
  onCenter: (slug: string) => void;
  back: { fromSearch: string; fromLabel: string };
}

/** Karta w środku i sześć najbliższych według wspólnych symboli. */
export function SymbolMap({ center, onCenter, back }: SymbolMapProps) {
  const related = useMemo(() => getRelatedCards(center), [center]);
  const [picked, setPicked] = useState('');
  const current = related.find(({ card }) => card.slug === picked) ?? related[0];
  const place = (i: number, radius: number) => {
    const angle = (i / related.length) * 2 * Math.PI - Math.PI / 2;
    return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) };
  };

  return (
    <div className="diagram">
      <div className="diagram-figure symbol-map" role="group" aria-label={`Karty bliskie karcie ${center.name}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {related.map(({ card, shared }, i) => {
            const end = place(i, CARD_RADIUS);
            return (
              <line
                key={card.slug}
                x1={50}
                y1={50}
                x2={end.x}
                y2={end.y}
                strokeWidth={shared.length * 0.3}
                className={card === current?.card ? 'map-line is-lit' : 'map-line'}
              />
            );
          })}
        </svg>
        {/* Klucz trzyma ten sam element, dlatego wybrana karta wędruje do środka. */}
        {[{ card: center, x: 50, y: 50 }, ...related.map(({ card }, i) => ({ card, ...place(i, CARD_RADIUS) }))]
          .sort((a, b) => a.card.deckOrder - b.card.deckOrder)
          .map(({ card, x, y }) => (
            <button
              key={card.slug}
              type="button"
              className={card === center ? 'map-card is-center' : 'map-card'}
              style={{ left: `${x}%`, top: `${y}%` }}
              disabled={card === center}
              aria-label={card === center ? `W środku: ${card.name}` : `Przenieś do środka: ${card.name}`}
              title={card.name}
              onClick={() => onCenter(card.slug)}
            >
              <img src={card.image} alt="" className="card-img" />
            </button>
          ))}
        {related.map(({ card, shared }, i) => {
          const { x, y } = place(i, COUNT_RADIUS);
          return (
            // Ta sama akcja jest na liście obok, dostępna z klawiatury.
            <button
              key={card.slug}
              type="button"
              className={card === current?.card ? 'map-count is-lit' : 'map-count'}
              style={{ left: `${x}%`, top: `${y}%` }}
              aria-hidden="true"
              tabIndex={-1}
              onClick={() => setPicked(card.slug)}
            >
              {shared.length}
            </button>
          );
        })}
      </div>

      <div className="diagram-side">
        <CardSelect id="map-center" label="Karta w środku" value={center.slug} onChange={onCenter} />
        {related.length > 0 && (
          <ul className="diagram-list" aria-label="Najbliższe karty i liczba wspólnych symboli">
            {related.map(({ card, shared }) => (
              <li key={card.slug}>
                <button
                  type="button"
                  className="text-link"
                  aria-pressed={card === current.card}
                  onClick={() => setPicked(card.slug)}
                >
                  {card.name}
                </button>
                <span className="note">{shared.length}</span>
              </li>
            ))}
          </ul>
        )}
        <DiagramPanel choice={`${center.slug} ${current?.card.slug}`}>
          {current ? (
            <>
              <h2 className="serif-title">
                {center.name} i {current.card.name}
              </h2>
              <dl className="definitions is-tight">
                {current.shared.map(({ symbol, details }) => (
                  <div key={symbol.id}>
                    <dt>
                      <Link
                        to={`/symbole/${symbol.id}`}
                        state={{ backTo: back.fromSearch, backLabel: back.fromLabel }}
                        className="text-link"
                      >
                        {symbol.name}
                      </Link>
                    </dt>
                    <dd>
                      {[center, current.card].map((card, i) => (
                        <span key={card.slug} className="map-detail">
                          <span className="note">{card.name}</span>
                          {details[i]}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link to={`/karta/${current.card.slug}`} state={back} className="text-link">
                Otwórz opis karty {current.card.name}
              </Link>
            </>
          ) : (
            <p>Ta karta nie dzieli symboli z żadną inną.</p>
          )}
        </DiagramPanel>
      </div>
    </div>
  );
}

/** Mapa na stronie karty: zaczyna od niej, a dalej wędruje bez opuszczania strony. */
export function CardMap({ card }: { card: TarotCard }) {
  const [centerSlug, setCenterSlug] = useState(card.slug);
  return (
    <SymbolMap
      center={getCardBySlug(centerSlug)!}
      onCenter={setCenterSlug}
      back={{ fromSearch: `/karta/${card.slug}`, fromLabel: `Wróć do karty ${card.name}` }}
    />
  );
}
