import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DOMAIN_GROUPS, type DomainId } from '../../data/domains';
import { getOwnStart } from '../../utils/ownItems';
import { useFirstName, useProfile } from '../../utils/profile';
import { openSettings } from '../../utils/settings';
import { useToday } from '../../utils/today';

/** Początek dziedziny: najpierw to, co dotyczy osoby, potem działy w grupach. */
export function DomainStart({ id }: { id: DomainId }) {
  const { pathname } = useLocation();
  const profile = useProfile();
  const today = useToday();
  const name = useFirstName();
  const { items, action, missing } = useMemo(
    () => getOwnStart(id, profile, today),
    [id, profile, today]
  );
  const state = { backTo: pathname, backLabel: 'Wróć', fromSearch: pathname, fromLabel: 'Wróć' };
  const needsData = missing && !profile;

  return (
    <>
      <section className="own-start" aria-labelledby="own-start">
        <div className="container">
          <h2 id="own-start" className="section-title">
            U ciebie{name && <span data-private>, {name}</span>}
          </h2>
          {items.length > 0 && (
            <ul className="own-items">
              {items.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} state={state} className="own-item">
                    {item.card ? (
                      <img src={item.card.image} alt="" width={300} height={500} className="card-img" />
                    ) : (
                      item.figure && <span className="own-figure">{item.figure}</span>
                    )}
                    <span className="own-text">
                      <span className="note">{item.label}</span>
                      <span className="own-title">{item.title}</span>
                      <span>{item.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {needsData && <p>{missing}</p>}
          <div className="own-actions">
            {needsData && (
              <button type="button" className="btn is-primary" onClick={() => openSettings([], 'birth')}>
                Uzupełnij dane
              </button>
            )}
            <Link to={action.to} className={needsData ? 'text-link' : 'btn is-primary'}>
              {action.label}
            </Link>
          </div>
        </div>
      </section>

      <nav className="container domain-groups" aria-label="Działy">
        {DOMAIN_GROUPS[id].map((group) => (
          <div key={group.title}>
            <h2 className="serif-title">{group.title}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} state={{ fromMenu: true }} className="domain-link">
                    <span>{link.label}</span>
                    <span className="note">{link.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}
