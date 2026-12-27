import { useState } from 'react';
import { Link } from 'react-router-dom';
import { myBirth, type BirthMemory } from '../utils/birthMemory';
import { getDailyTip } from '../utils/dailyTip';
import { useFirstName } from '../utils/profile';
import { useSetting } from '../utils/settings';
import { useToday } from '../utils/today';
import { RestartIcon } from './icons';

/** Krótka podpowiedź na dziś; pojawia się dopiero po zapisaniu danych urodzenia. */
export function DailyTip() {
  const saved = myBirth.useSaved();
  const isWanted = useSetting('daily');
  const today = useToday();
  if (!saved || !isWanted) return null;
  // Klucz losuje od nowa, gdy zmienią się dane albo minie północ.
  return <Tip key={`${JSON.stringify(saved)}${today.toDateString()}`} birth={saved} today={today} />;
}

function Tip({ birth, today }: { birth: BirthMemory; today: Date }) {
  const [tip, setTip] = useState(() => getDailyTip(birth, today));
  const name = useFirstName();
  if (!tip) return null;
  return (
    <section className="daily-tip" aria-label="Podpowiedź na dziś">
      <Link
        key={tip.id}
        to={tip.link.to}
        state={{ fromSearch: '/', fromLabel: 'Wróć do wyszukiwarki' }}
        className="daily-link"
      >
        <img src={tip.card.image} alt="" width={300} height={500} className="card-img" />
        <span className="daily-text">
          <span className="note">
            {name ? (
              <>
                {/* Imię nie trafia do AI razem z treścią strony. */}
                <span data-private>{name}, </span>
                {tip.label.startsWith('Księżyc')
                  ? tip.label
                  : tip.label.charAt(0).toLowerCase() + tip.label.slice(1)}
              </>
            ) : (
              tip.label
            )}
          </span>
          <span className="daily-title">{tip.title}</span>
          <span className="daily-body">{tip.text}</span>
          <span className="sr-only">Na podstawie: {tip.source}</span>
        </span>
      </Link>
      <button
        type="button"
        className="icon-btn"
        aria-label="Wylosuj inną podpowiedź"
        title="Wylosuj inną"
        onClick={() => setTip(getDailyTip(birth, today, tip))}
      >
        <RestartIcon />
      </button>
    </section>
  );
}
