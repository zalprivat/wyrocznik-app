import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_CARDS } from '../data';
import { searchCards } from '../utils/search';
import { HighlightText } from '../utils/highlight';
import { cardNumeral, SUIT_TABS } from '../utils/cardLabels';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';
import type { SuitType } from '../types/tarot';
import { IconField } from './IconField';

interface SpreadCardPickerModalProps {
  eyebrow: string;
  title: string;
  question: string;
  usedSlugs: Set<string>;
  currentSlug?: string;
  initialReversed?: boolean;
  initialSuit?: SuitType;
  onSelect: (slug: string, isReversed: boolean) => void;
  /** Brak funkcji ukrywa losowanie, np. gdy karty wybiera się świadomie. */
  onDraw?: () => void;
  onClose: () => void;
}

const FILTERS: Array<{ id: SuitType | 'all'; label: string }> = [
  { id: 'all', label: 'Wszystkie' },
  ...SUIT_TABS,
];

/** Panel wyboru karty; montuje się dopiero po otwarciu. */
export function SpreadCardPickerModal({
  eyebrow,
  title,
  question,
  usedSlugs,
  currentSlug,
  initialReversed = false,
  initialSuit,
  onSelect,
  onDraw,
  onClose,
}: SpreadCardPickerModalProps) {
  const [query, setQuery] = useState('');
  const [suit, setSuit] = useState<SuitType | 'all'>(initialSuit ?? 'all');
  const [isReversed, setIsReversed] = useState(initialReversed);
  const inputRef = useRef<HTMLInputElement>(null);

  const dialogRef = useDialogFocus<HTMLDivElement>(true, onClose);
  useBodyScrollLock(true);

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  const results = useMemo(
    () =>
      searchCards(ALL_CARDS, query).filter(({ card }) => suit === 'all' || card.suit === suit),
    [query, suit]
  );

  return (
    <div
      ref={dialogRef}
      className="full-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="picker-title"
    >
      <div className="container picker">
        <div className="picker-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="picker-title" className="serif-title">
              {title}
            </h2>
            <p>{question}</p>
          </div>
          <button type="button" className="text-btn" onClick={onClose}>
            Zamknij
          </button>
        </div>

        <div className="picker-controls">
          <label htmlFor="spread-picker-search" className="sr-only">
            Szukaj karty
          </label>
          <IconField kind="search">
            <input
              ref={inputRef}
              id="spread-picker-search"
              type="search"
              className="field"
              placeholder="Nazwa karty lub synonim, np. 2 kijów"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </IconField>
          <div className="tabs" role="group" aria-label="Pozycja wybieranej karty">
            <button
              type="button"
              className="tab"
              aria-pressed={!isReversed}
              onClick={() => setIsReversed(false)}
            >
              Prosta
            </button>
            <button
              type="button"
              className="tab"
              aria-pressed={isReversed}
              onClick={() => setIsReversed(true)}
            >
              Odwrócona
            </button>
          </div>
          <div className="tabs-scroller">
            <div className="tabs" role="group" aria-label="Część talii">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  className="tab"
                  aria-pressed={suit === filter.id}
                  onClick={() => setSuit(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          {onDraw && (
            <button type="button" className="btn" onClick={onDraw}>
              Wylosuj kartę
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <p>
            Brak kart dla „{query}”
            {suit !== 'all' && ' w tej części talii'}. Spróbuj innego słowa lub synonimu.
          </p>
        ) : (
          <div className="picker-grid">
            {results.map(({ card, highlightTerms }) => {
              const isCurrent = card.slug === currentSlug;
              const isAlreadyUsed = !isCurrent && usedSlugs.has(card.slug);

              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={isAlreadyUsed}
                  className="card-tile"
                  onClick={() => onSelect(card.slug, isReversed)}
                >
                  <img
                    src={card.image}
                    alt=""
                    width={300}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className={`card-img${isReversed ? ' is-reversed' : ''}`}
                  />
                  <span className="caption">
                    <span className="caption-numeral">{cardNumeral(card)}</span>
                    <span className="caption-name">
                      <HighlightText text={card.name} terms={highlightTerms} />
                    </span>
                    {isAlreadyUsed && <span className="caption-state">Już w rozkładzie</span>}
                    {isCurrent && <span className="caption-state">Obecna karta</span>}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
