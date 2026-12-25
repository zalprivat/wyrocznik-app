import { useState } from 'react';
import { Link } from 'react-router-dom';
import { myBirth, type BirthMemory } from '../utils/birthMemory';
import { getDailyTip } from '../utils/dailyTip';
import { useFirstName } from '../utils/profile';
import { useSetting } from '../utils/settings';

/** Krótka podpowiedź na dziś; pojawia się dopiero po zapisaniu danych urodzenia. */
export function DailyTip() {
  const saved = myBirth.useSaved();
  const isWanted = useSetting('daily');
  if (!saved || !isWanted) return null;
  // Klucz losuje od nowa, gdy zapisane dane się zmienią.
  return <Tip key={JSON.stringify(saved)} birth={saved} />;
}

function Tip({ birth }: { birth: BirthMemory }) {
  const [tip, setTip] = useState(() => getDailyTip(birth, new Date()));
  const name = useFirstName();
  if (!tip) return null;
  return (
    <section className={tip.card ? 'daily-tip has-card' : 'daily-tip'} aria-label="Podpowiedź na dziś">
      {tip.card && <img src={tip.card.image} alt="" width={300} height={500} className="card-img" />}
      <div aria-live="polite">
        <p className="note">
          {name ? (
            <>
              {/* Imię nie trafia do AI razem z treścią strony. */}
              <span data-private>{name}, </span>
              {tip.label.charAt(0).toLowerCase() + tip.label.slice(1)}
            </>
          ) : (
            tip.label
          )}
        </p>
        <h2 className="serif-title">{tip.title}</h2>
        <p>{tip.text}</p>
        <p className="note daily-source">Na podstawie: {tip.source}</p>
        <div className="daily-actions">
          <Link
            to={tip.link.to}
            state={{ fromSearch: '/', fromLabel: 'Wróć do wyszukiwarki' }}
            className="text-link"
          >
            {tip.link.label}
          </Link>
          <button
            type="button"
            className="text-btn"
            onClick={() => setTip(getDailyTip(birth, new Date(), tip))}
          >
            Wylosuj inną
          </button>
        </div>
      </div>
    </section>
  );
}
