import { useState } from 'react';
import type { SearchResult } from '../utils/search';
import { CardLink } from './CardLink';
import { HighlightText } from '../utils/highlight';
import { cardNumeral } from '../utils/cardLabels';

interface CardGridItemProps {
  result: SearchResult;
  fromSearch: string;
  /** Pod kartą hasło zamiast nazwy, która jest już na ilustracji. */
  captionKeyword?: boolean;
}

export function CardGridItem({ result, fromSearch, captionKeyword = false }: CardGridItemProps) {
  const { card, matchedSectionLabel, excerpt, highlightTerms } = result;
  // Czytnik ekranu nie powtarza nazwy, gdy hasło pod kartą brzmi tak samo.
  const isNamed = !captionKeyword || card.keywords.upright[0].toLowerCase() === card.name.toLowerCase();
  const [imgSrc, setImgSrc] = useState(card.image);
  const [retried, setRetried] = useState(false);

  return (
    <CardLink
      to={`/karta/${card.slug}`}
      state={{ fromSearch }}
      id={`card-link-${card.slug}`}
      className="card-tile"
    >
      <img
        src={imgSrc}
        alt={isNamed ? '' : card.name}
        width={300}
        height={500}
        loading="lazy"
        decoding="async"
        className="card-img"
        onError={() => {
          if (!retried) {
            setRetried(true);
            setImgSrc(`${card.image}?retry=1`);
          }
        }}
      />
      <span className="caption">
        {captionKeyword ? (
          <span className="caption-name">{card.keywords.upright[0]}</span>
        ) : (
          <>
            <span className="caption-numeral">{cardNumeral(card)}</span>
            <span className="caption-name">
              <HighlightText text={card.name} terms={highlightTerms} />
            </span>
          </>
        )}
      </span>
      {matchedSectionLabel && (
        <span className="card-tile-match">
          <span className="meta-label">{matchedSectionLabel}</span>
          {excerpt && (
            <span className="card-tile-excerpt">
              <HighlightText text={excerpt} terms={highlightTerms} />
            </span>
          )}
        </span>
      )}
    </CardLink>
  );
}
