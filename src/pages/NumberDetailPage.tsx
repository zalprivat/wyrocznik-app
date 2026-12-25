import { useEffect, type ReactNode } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Eyebrow } from '../components/Eyebrow';
import { PersonalSection } from '../components/personal/PersonalSection';
import { getNumberEntry, type NumberEntry } from '../data/numerology';
import { getSymbolById } from '../data/symbols';
import type { TarotCard } from '../types/tarot';
import { getNumberFamily } from '../utils/numerology';
import { numberRows } from '../utils/personalRows';
import { useSavedName } from '../utils/savedName';

export function NumberDetailPage() {
  const { liczba } = useParams<{ liczba: string }>();
  const entry = liczba && /^\d+$/.test(liczba) ? getNumberEntry(Number(liczba)) : undefined;

  useEffect(() => {
    document.title = entry
      ? `Liczba ${entry.value} w tarocie | Wyrocznik`
      : 'Nie znaleziono liczby | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [entry]);

  if (!entry) {
    return (
      <main className="page">
        <div className="container empty-state">
          <h1>Nie znaleziono liczby</h1>
          <p>Osobne strony mają liczby od 0 do 10.</p>
          <Link to="/numerologia" className="btn">
            Zobacz wszystkie liczby
          </Link>
        </div>
      </main>
    );
  }
  return <NumberArticle entry={entry} />;
}

function NumberArticle({ entry }: { entry: NumberEntry }) {
  const location = useLocation();
  const back = location.state as { backTo?: string; backLabel?: string } | null;
  const symbol = getSymbolById(`liczba-${entry.value}`)!;
  const { majors, minors, courts } = getNumberFamily(entry.value);
  const name = useSavedName();
  const previous = getNumberEntry(entry.value - 1);
  const next = getNumberEntry(entry.value + 1);

  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to="/numerologia">Numerologia</Link>
              </li>
              <li aria-current="page">{symbol.name}</li>
            </ol>
          </nav>
          {back?.backTo && (
            <Link to={back.backTo} className="text-link">
              {back.backLabel}
            </Link>
          )}
        </div>

        <div className="page-head">
          <Eyebrow parts={[`Liczba ${entry.value}`, entry.theme]} />
          <h1>{symbol.name}</h1>
          <p className="lead">{symbol.lead}</p>
        </div>

        <div className="two-columns symbol-body">
          <section>
            <h2>Znaczenie</h2>
            {entry.essence.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
          <div className="number-aside">
            <section>
              <h2>Miejsce w cyklu</h2>
              <p>{entry.cycle}</p>
            </section>
            <section>
              <h2>Pochodzenie</h2>
              <p>{symbol.roots}</p>
              <Link
                to={`/symbole/${symbol.id}`}
                state={{ backTo: location.pathname, backLabel: 'Wróć do numerologii' }}
                className="text-link"
              >
                Hasło w słowniku symboli
              </Link>
            </section>
          </div>
        </div>
      </div>

      <section className="wash-strip" aria-labelledby="number-question">
        <div className="container two-columns">
          <dl className="symbol-poles">
            <div>
              <dt>Światło</dt>
              <dd>{symbol.light}</dd>
            </div>
            <div>
              <dt>Cień i pozycja odwrócona</dt>
              <dd>{symbol.shadow}</dd>
            </div>
          </dl>
          <div>
            <h2 id="number-question">Pytanie do siebie</h2>
            <p className="quote">{symbol.question}</p>
          </div>
        </div>
      </section>

      <PersonalSection
        id="number"
        title="Ta liczba u ciebie"
        rows={(profile) => numberRows(profile, name, entry.value, new Date())}
      />
      <CardSection id="wielkie" title="Wielkie Arkana" intro={entry.family} cards={majors} from={entry} />
      {entry.suits && (
        <CardSection id="kolory" title="Cztery kolory" intro={entry.suits} cards={minors} from={entry}>
          {entry.value === 1 && (
            <p className="note">
              Do rodziny jedynki należą też Dziesiątki, bo 1 + 0 = 1.{' '}
              <Link to="/numerologia/10" className="text-link">
                Zobacz dziesiątkę
              </Link>
            </p>
          )}
        </CardSection>
      )}
      {courts.length > 0 && (
        <CardSection
          id="dwor"
          title="Karty dworskie"
          intro={`Figury dworskie liczy się po dziesiątce. Te mają numer ${courts[0].number}, który po redukcji daje ${entry.value}.`}
          cards={courts}
          from={entry}
        />
      )}

      {entry.life && (
        <section className="wash-strip" aria-label="Liczba w dacie urodzenia">
          <div className="container two-columns">
            <div>
              <h2>Jako droga życia</h2>
              <p>{entry.life}</p>
            </div>
            <div>
              <h2>Jako rok osobisty</h2>
              <p>{entry.year}</p>
            </div>
            <Link to="/numerologia?dzial=twoje" className="text-link">
              Policz swoje liczby
            </Link>
          </div>
        </section>
      )}

      <nav className="container number-nav" aria-label="Sąsiednie liczby">
        {previous && (
          <Link to={`/numerologia/${previous.value}`} className="text-link">
            Poprzednia: {previous.value}, {previous.theme.toLowerCase()}
          </Link>
        )}
        {next && (
          <Link to={`/numerologia/${next.value}`} className="text-link number-nav-next">
            Następna: {next.value}, {next.theme.toLowerCase()}
          </Link>
        )}
      </nav>
    </main>
  );
}

interface CardSectionProps {
  id: string;
  title: string;
  intro: string;
  cards: TarotCard[];
  from: NumberEntry;
  children?: ReactNode;
}

function CardSection({ id, title, intro, cards, from, children }: CardSectionProps) {
  return (
    <section className="container number-section" aria-labelledby={`number-${id}`}>
      <div className="symbol-section-head">
        <h2 id={`number-${id}`} className="section-title">
          {title}
        </h2>
        <p>{intro}</p>
        {children}
      </div>
      <ul className="symbol-cards">
        {cards.map((card) => (
          <li key={card.id}>
            <Link
              to={`/karta/${card.slug}`}
              state={{ fromSearch: `/numerologia/${from.value}`, fromLabel: 'Wróć do liczby' }}
              className="symbol-card-link"
            >
              <img
                src={card.image}
                alt=""
                width={300}
                height={500}
                loading="lazy"
                className="card-img"
              />
              <span className="sr-only">Zobacz kartę {card.name}</span>
            </Link>
            <div className="text-block">
              <h3>{card.name}</h3>
              <p className="note">{card.esotericCorrespondences.numerology.numberLabel}</p>
              <p>{card.esotericCorrespondences.numerology.explanation}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
