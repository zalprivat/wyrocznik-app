import type { TarotCard } from '../../types/tarot';
import { cardNumeral } from '../../utils/cardLabels';
import { CardLink } from '../CardLink';

interface DiagramCardsProps {
  cards: TarotCard[];
  from: string;
  fromLabel: string;
}

/** Rząd kart prowadzących z diagramu do opisów. */
export function DiagramCards({ cards, from, fromLabel }: DiagramCardsProps) {
  return (
    <div className="deck-links is-start">
      {cards.map((card) => (
        <CardLink
          key={card.id}
          to={`/karta/${card.slug}`}
          state={{ fromSearch: from, fromLabel }}
          className="deck-link"
        >
          <img src={card.image} alt="" loading="lazy" className="card-img" />
          <span className="caption">
            {card.arcana === 'major' && (
              <span className="caption-numeral">{cardNumeral(card)}</span>
            )}
            <span className="caption-name">{card.name}</span>
          </span>
        </CardLink>
      ))}
    </div>
  );
}
