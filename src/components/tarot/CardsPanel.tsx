import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ALL_CARDS } from '../../data';
import type { TarotCard } from '../../types/tarot';
import { SUIT_TABS } from '../../utils/cardLabels';
import { searchCards } from '../../utils/search';
import { tarotUrl } from '../../utils/tarotUrl';
import { CardGridItem } from '../CardGridItem';
import { FilterBar } from './FilterBar';

const FILTERS = [{ id: 'all' as const, label: 'Cała talia' }, ...SUIT_TABS];
type CardFilter = (typeof FILTERS)[number]['id'];

const RESULTS = new Map(searchCards(ALL_CARDS, '').map((result) => [result.card, result]));

export function CardGrid({ cards, fromSearch }: { cards: TarotCard[]; fromSearch: string }) {
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <CardGridItem key={card.id} result={RESULTS.get(card)!} fromSearch={fromSearch} captionKeyword />
      ))}
    </div>
  );
}

export function CardsPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('grupa');
  const filter: CardFilter = FILTERS.find(({ id }) => id === requested)?.id ?? 'all';
  const isAll = filter === 'all';
  const url = tarotUrl('karty', isAll ? {} : { grupa: filter });
  const sections = useMemo(
    () =>
      SUIT_TABS.filter(({ id }) => isAll || id === filter).map((suit) => ({
        ...suit,
        cards: ALL_CARDS.filter((card) => card.suit === suit.id),
      })),
    [filter, isAll]
  );

  return (
    <div className="container">
      <FilterBar
        label="Grupa kart"
        options={FILTERS}
        value={filter}
        onChange={(id) =>
          setSearchParams({ dzial: 'karty', ...(id !== 'all' && { grupa: id }) }, { replace: true })
        }
      />
      <div className="card-sections">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`heading-spis-${section.id}`}>
            <h2 id={`heading-spis-${section.id}`} className={isAll ? undefined : 'sr-only'}>
              {section.label}
            </h2>
            <CardGrid cards={section.cards} fromSearch={url} />
          </section>
        ))}
      </div>
    </div>
  );
}
