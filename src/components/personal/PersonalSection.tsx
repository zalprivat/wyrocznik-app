import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { PersonalRow } from '../../utils/personalRows';
import { nextStep, useProfile, type Profile } from '../../utils/profile';
import { openSettings } from '../../utils/settings';

interface PersonalSectionProps {
  id: string;
  title: string;
  /** Wiersze dla zapisanych danych; pusta lista chowa całą sekcję. */
  rows: (profile: Profile) => PersonalRow[];
  /** Na stronach zbiorczych: co pojawi się po uzupełnieniu danych. */
  invitation?: string;
  /** Podpowiedź kolejnych danych; domyślnie godzina i miejsce urodzenia. */
  missing?: string | null;
  children?: ReactNode;
}

/** Część strony ułożona z danych zapisanych w ustawieniach. */
export function PersonalSection({ id, title, rows, invitation, missing: ownMissing, children }: PersonalSectionProps) {
  const { pathname, search } = useLocation();
  const profile = useProfile();
  if (!profile) return invitation ? <MoreData>{invitation}</MoreData> : null;

  const items = rows(profile);
  const missing = !invitation ? null : ownMissing === undefined ? nextStep(profile) : ownMissing;
  if (items.length === 0) return missing ? <MoreData>{missing}</MoreData> : null;
  const back = {
    backTo: pathname + search,
    backLabel: 'Wróć',
    fromSearch: pathname + search,
    fromLabel: 'Wróć',
  };
  return (
    <section className="container birth-section personal" aria-labelledby={`personal-${id}`}>
      <h2 id={`personal-${id}`} className="section-title">
        {title}
      </h2>
      <dl className="definitions personal-rows">
        {items.map((item) => (
          <div key={item.term}>
            <dt>
              {item.to ? (
                <Link to={item.to} state={back} className="text-link">
                  {item.term}
                </Link>
              ) : (
                item.term
              )}
              {item.note && <span className="note">{item.note}</span>}
            </dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
      {children}
      {missing && <MoreDataLine>{missing}</MoreDataLine>}
    </section>
  );
}

function MoreDataLine({ children }: { children: string }) {
  return (
    <p className="more-data">
      {children}{' '}
      <button type="button" className="text-btn" onClick={() => openSettings([], 'birth')}>
        Uzupełnij dane
      </button>
    </p>
  );
}

const MoreData = ({ children }: { children: string }) => (
  <div className="container more-data-alone">
    <MoreDataLine>{children}</MoreDataLine>
  </div>
);
