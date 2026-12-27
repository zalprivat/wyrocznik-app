import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Eyebrow } from '../components/Eyebrow';
import { SymbolList } from '../components/SymbolList';
import { getSymbolById } from '../data/symbols';
import { formatCardsPl } from '../utils/cardLabels';
import { getSymbolCategory, getSymbolOccurrences } from '../utils/symbolLinks';
import type { TarotSymbol } from '../types/symbols';
import { tarotUrl } from '../utils/tarotUrl';

const INITIAL_CARDS = 8;

export function SymbolDetailPage() {
  const { id } = useParams<{ id: string }>();
  const symbol = id ? getSymbolById(id) : undefined;

  useEffect(() => {
    document.title = symbol
      ? `${symbol.name} — symbol w tarocie | Wyrocznik`
      : 'Nie znaleziono symbolu | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [symbol]);

  if (!symbol) {
    return (
      <main className="page">
        <div className="container empty-state">
          <h1>Nie znaleziono symbolu</h1>
          <p>Takiego hasła nie ma w słowniku.</p>
          <Link to={tarotUrl('symbole')} className="btn">
            Zobacz wszystkie symbole
          </Link>
        </div>
      </main>
    );
  }

  // Klucz zwija listę kart po przejściu do innego hasła.
  return <SymbolArticle key={symbol.id} symbol={symbol} />;
}

function SymbolArticle({ symbol }: { symbol: TarotSymbol }) {
  const location = useLocation();
  const back = location.state as { backTo?: string; backLabel?: string } | null;
  const [showAll, setShowAll] = useState(false);
  const category = getSymbolCategory(symbol);
  const occurrences = useMemo(() => getSymbolOccurrences(symbol), [symbol]);
  const cardCount = new Set(occurrences.map((item) => item.card.id)).size;
  const visible = showAll ? occurrences : occurrences.slice(0, INITIAL_CARDS);
  const related = symbol.related.flatMap((relatedId) => getSymbolById(relatedId) ?? []);

  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to={tarotUrl('symbole')}>Symbole</Link>
              </li>
              <li>
                <Link
                  to={tarotUrl('symbole', { kategoria: category.isMatch ? 'odpowiedniki' : category.id })}
                >
                  {category.isMatch ? 'Odpowiedniki' : category.label}
                </Link>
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
          <Eyebrow parts={[category.label, formatCardsPl(cardCount)]} />
          <h1>{symbol.name}</h1>
          <p className="lead">{symbol.lead}</p>
        </div>

        <div className="two-columns symbol-body">
          <section>
            <h2>Znaczenie</h2>
            <p>{symbol.meaning}</p>
            {symbol.cards.by === 'number' && (
              <Link
                to={`/numerologia/${symbol.cards.value}`}
                state={{ backTo: `/symbole/${symbol.id}`, backLabel: 'Wróć do symbolu' }}
                className="text-link"
              >
                Pełne omówienie liczby
              </Link>
            )}
            {symbol.cards.by === 'astrology' && (
              <Link
                to={`/astrologia/${symbol.id.replace('zodiak-', 'znak/').replace('planeta-', 'planeta/')}`}
                state={{ backTo: `/symbole/${symbol.id}`, backLabel: 'Wróć do symbolu' }}
                className="text-link"
              >
                Pełne omówienie w dziale Astrologia
              </Link>
            )}
          </section>
          <section>
            <h2>Pochodzenie</h2>
            <p>{symbol.roots}</p>
          </section>
        </div>
      </div>

      <section className="wash-strip" aria-labelledby="symbol-question">
        <div className="container two-columns">
          <dl className="symbol-poles">
            <div>
              <dt>Gdy karta leży prosto</dt>
              <dd>{symbol.light}</dd>
            </div>
            <div>
              <dt>Cień i pozycja odwrócona</dt>
              <dd>{symbol.shadow}</dd>
            </div>
          </dl>
          <div>
            <h2 id="symbol-question">Pytanie do siebie</h2>
            <p className="quote">{symbol.question}</p>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="symbol-cards">
        <h2 id="symbol-cards" className="section-title">
          Na kartach
        </h2>
        <ul className="symbol-cards">
          {visible.map((item) => (
            <li key={`${item.card.id}-${item.heading}`}>
              <Link
                to={`/karta/${item.card.slug}`}
                state={{ fromSearch: `/symbole/${symbol.id}`, fromLabel: 'Wróć do symbolu' }}
                className="symbol-card-link"
              >
                <img
                  src={item.card.image}
                  alt=""
                  width={300}
                  height={500}
                  loading="lazy"
                  className="card-img"
                />
                <span className="sr-only">{item.card.name}</span>
              </Link>
              <div className="text-block">
                <h3>{item.card.name}</h3>
                <p className="note">{item.heading}</p>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {!showAll && occurrences.length > INITIAL_CARDS && (
          <button type="button" className="btn symbol-more" onClick={() => setShowAll(true)}>
            Pokaż wszystkie ({occurrences.length})
          </button>
        )}
      </section>

      <section className="container symbol-related" aria-labelledby="symbol-related">
        <h2 id="symbol-related" className="section-title">
          Symbole pokrewne
        </h2>
        <SymbolList symbols={related} />
      </section>
    </main>
  );
}
