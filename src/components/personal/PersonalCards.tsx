import { useMemo } from 'react';
import { CardLink } from '../CardLink';
import { getPersonalCards, useProfile } from '../../utils/profile';
import { useToday } from '../../utils/today';
import { capitalize, listPl } from '../../utils/text';

/** Karty, które wynikają z daty i godziny urodzenia. */
export function PersonalCards() {
  const profile = useProfile();
  const today = useToday();
  const cards = useMemo(() => (profile ? getPersonalCards(profile, today) : []), [profile, today]);
  if (cards.length === 0) return null;
  // Jedna karta może mieć kilka ról; pokazuje się wtedy raz.
  const unique = [...new Map(cards.map(({ card }) => [card.id, card])).values()];
  const rolesOf = (id: string) => cards.filter(({ card }) => card.id === id).map(({ role }) => role);
  return (
    <section className="container birth-section personal" aria-labelledby="personal-cards">
      <h2 id="personal-cards" className="section-title">
        Twoje karty
      </h2>
      <div className="deck-links is-start">
        {unique.map((card) => (
          <CardLink
            key={card.id}
            to={`/karta/${card.slug}`}
            state={{ fromSearch: '/astrologia?dzial=tarot', fromLabel: 'Wróć do astrologii' }}
            className="deck-link"
          >
            <img src={card.image} alt="" loading="lazy" className="card-img" />
            <span className="caption">
              <span className="caption-name">{card.name}</span>
              <span className="caption-role">{capitalize(listPl(rolesOf(card.id)))}</span>
            </span>
          </CardLink>
        ))}
      </div>
    </section>
  );
}
