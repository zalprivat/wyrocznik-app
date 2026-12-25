import { Link } from 'react-router-dom';
import { CARDS_BY_SLUG } from '../../data';
import { HOUSES } from '../../data/astrology/houses';
import { FOCUS_GUIDE } from '../../data/spreadGuides';
import type { PlacedCard, SpreadSlot, TarotSpread } from '../../types/spreads';
import { numberedCardName } from '../../utils/cardLabels';
import type { FilledSlotAnalysis } from '../../utils/spreadAnalysis';
import { getAreaReading, type ReadingArea } from '../../utils/spreadInsights';
import { Eyebrow } from '../Eyebrow';

interface SlotPanelProps {
  spread: TarotSpread;
  slot: SpreadSlot;
  entry?: PlacedCard;
  reading?: FilledSlotAnalysis;
  area: ReadingArea;
  canDraw: boolean;
  onPick: () => void;
  onReveal: () => void;
  onRotate: () => void;
  onRemove: () => void;
  onDrawClarifier: () => void;
  onPickClarifier: () => void;
  onRemoveClarifier: () => void;
  onMove: (step: 1 | -1) => void;
  onOpenReading: () => void;
}

/** Omówienie wybranego miejsca tuż pod stołem. */
export function SlotPanel({
  spread,
  slot,
  entry,
  reading,
  area,
  canDraw,
  onPick,
  onReveal,
  onRotate,
  onRemove,
  onDrawClarifier,
  onPickClarifier,
  onRemoveClarifier,
  onMove,
  onOpenReading,
}: SlotPanelProps) {
  const focus = FOCUS_GUIDE[slot.focus];
  const clarifier = entry?.clarifier && CARDS_BY_SLUG[entry.clarifier.slug];
  const house = spread.id === 'kosmogram' ? HOUSES[slot.position - 1] : undefined;

  return (
    <section id="slot-panel" className="slot-panel" aria-labelledby="slot-panel-title">
      <Eyebrow parts={[`Miejsce ${slot.position}`, focus.name]} />
      <h2 id="slot-panel-title" className="serif-title">
        {slot.label}
      </h2>
      <p>{slot.meaning}</p>
      <p className="quote">{slot.question}</p>

      {reading && (
        <div className="slot-panel-card">
          <img
            src={reading.card.image}
            alt=""
            className={`card-img is-rotatable${reading.isReversed ? ' is-reversed' : ''}`}
          />
          <div className="text-block">
            <h3>
              {numberedCardName(reading.card)}
              {reading.isReversed && ' (odwrócona)'}
            </h3>
            <p>{getAreaReading(reading.card, reading.isReversed, area) ?? reading.focusReading}</p>
            <button type="button" className="text-link" onClick={onOpenReading}>
              Całe omówienie tej karty
            </button>
          </div>
        </div>
      )}

      <dl className="definitions">
        <div>
          <dt>Jak czytać to miejsce</dt>
          <dd>{focus.how}</dd>
        </div>
        {(!reading || reading.isReversed) && (
          <div>
            <dt>Karta odwrócona</dt>
            <dd>{focus.reversed}</dd>
          </div>
        )}
        {house && (
          <div>
            <dt>Dom horoskopu</dt>
            <dd>
              <p>{house.lead}</p>
              <Link to={`/astrologia/dom/${house.number}`} className="text-link">
                {house.title}
              </Link>
            </dd>
          </div>
        )}
        {clarifier && entry?.clarifier && (
          <div>
            <dt>Karta wyjaśniająca</dt>
            <dd>
              <strong>
                {clarifier.name}
                {entry.clarifier.isReversed && ' (odwrócona)'}
              </strong>
              <p>
                {entry.clarifier.isReversed
                  ? clarifier.generalMeaning.adviceAndCardOfTheDay.reversedAdvice
                  : clarifier.generalMeaning.adviceAndCardOfTheDay.uprightAdvice}
              </p>
            </dd>
          </div>
        )}
      </dl>

      <div className="table-actions">
        {!entry && (
          <button type="button" className="btn" onClick={onPick}>
            Wybierz kartę
          </button>
        )}
        {entry?.hidden && (
          <button type="button" className="btn" onClick={onReveal}>
            Odkryj kartę
          </button>
        )}
        {reading && (
          <>
            <button type="button" className="btn" onClick={onPick}>
              Zmień kartę
            </button>
            <button type="button" className="btn" onClick={onRotate}>
              Obróć
            </button>
            {clarifier ? (
              <button type="button" className="btn" onClick={onRemoveClarifier}>
                Zabierz wyjaśniającą
              </button>
            ) : (
              <button
                type="button"
                className="btn"
                onClick={canDraw ? onDrawClarifier : onPickClarifier}
              >
                Dołóż wyjaśniającą
              </button>
            )}
            {!clarifier && canDraw && (
              <button type="button" className="text-btn" onClick={onPickClarifier}>
                Wskaż wyjaśniającą
              </button>
            )}
          </>
        )}
        {entry && (
          <button type="button" className="text-btn" onClick={onRemove}>
            Usuń z tego miejsca
          </button>
        )}
      </div>
      {reading && !clarifier && (
        <p className="note">
          Kartę wyjaśniającą dokłada się, gdy znaczenie pozostaje niejasne. Jedna na miejsce
          wystarczy.
        </p>
      )}

      {spread.slots.length > 1 && (
        <div className="slot-panel-nav">
          <button type="button" className="text-link" onClick={() => onMove(-1)}>
            Poprzednie miejsce
          </button>
          <button type="button" className="text-link" onClick={() => onMove(1)}>
            Następne miejsce
          </button>
        </div>
      )}
    </section>
  );
}
