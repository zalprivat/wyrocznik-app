import { useEffect, type ReactNode } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Eyebrow } from '../components/Eyebrow';
import { PersonalSection } from '../components/personal/PersonalSection';
import {
  PLANET_NAMES,
  PLANET_IDS,
  ROMAN,
  SIGN_NAMES,
  elementOfSign,
  modalityOfSign,
  type PlanetId,
} from '../data/astrology/basics';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { HOUSES } from '../data/astrology/houses';
import { PLANETS } from '../data/astrology/planets';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import { SIGNS } from '../data/astrology/signs';
import { getSymbolById } from '../data/symbols';
import { houseRows, planetRows, signRows } from '../utils/personalRows';
import { getSymbolOccurrences } from '../utils/symbolLinks';
import type { TarotSymbol } from '../types/symbols';

const KINDS = {
  znak: { tab: 'znaki', label: 'Znaki', ids: SIGNS.map((sign) => sign.id) },
  planeta: { tab: 'planety', label: 'Planety', ids: [...PLANET_IDS] as string[] },
  dom: { tab: 'domy', label: 'Domy', ids: HOUSES.map((house) => String(house.number)) },
};
type Kind = keyof typeof KINDS;

function nameOf(kind: Kind, index: number): string {
  if (kind === 'znak') return SIGN_NAMES[index].name;
  if (kind === 'planeta') return PLANET_NAMES[PLANET_IDS[index]].name;
  return `Dom ${ROMAN[index]}`;
}

export function AstroDetailPage() {
  const { typ, id } = useParams<{ typ: string; id: string }>();
  const kind = typ && Object.hasOwn(KINDS, typ) ? (typ as Kind) : null;
  const index = kind && id ? KINDS[kind].ids.indexOf(id) : -1;
  const title = kind && index >= 0 ? nameOf(kind, index) : null;

  useEffect(() => {
    document.title = title ? `${title} w astrologii | Wyrocznik` : 'Nie znaleziono hasła | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [title]);

  if (!kind || !title) {
    return (
      <main className="page">
        <div className="container empty-state">
          <h1>Nie znaleziono hasła</h1>
          <p>Takiego znaku, planety ani domu nie ma w tym dziale.</p>
          <Link to="/astrologia" className="btn">
            Przejdź do astrologii
          </Link>
        </div>
      </main>
    );
  }
  return (
    <>
      {kind === 'znak' && <SignArticle index={index} />}
      {kind === 'planeta' && <PlanetArticle index={index} />}
      {kind === 'dom' && <HouseArticle index={index} />}
    </>
  );
}

interface ShellProps {
  kind: Kind;
  index: number;
  eyebrow: string[];
  heading: string;
  lead: string;
  children: ReactNode;
}

/** Wspólna rama: ścieżka, nagłówek i przejście do sąsiednich haseł. */
function Shell({ kind, index, eyebrow, heading, lead, children }: ShellProps) {
  const back = useLocation().state as { backTo?: string; backLabel?: string } | null;
  const { tab, label, ids } = KINDS[kind];
  const previous = (index + ids.length - 1) % ids.length;
  const next = (index + 1) % ids.length;
  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to="/astrologia">Astrologia</Link>
              </li>
              <li>
                <Link to={`/astrologia?dzial=${tab}`}>{label}</Link>
              </li>
              <li aria-current="page">{nameOf(kind, index)}</li>
            </ol>
          </nav>
          {back?.backTo && (
            <Link to={back.backTo} className="text-link">
              {back.backLabel}
            </Link>
          )}
        </div>
        <div className="page-head">
          <Eyebrow parts={eyebrow} />
          <h1>{heading}</h1>
          <p className="lead">{lead}</p>
        </div>
      </div>
      {children}
      <nav className="container number-nav" aria-label="Sąsiednie hasła">
        <Link to={`/astrologia/${kind}/${ids[previous]}`} className="text-link">
          Poprzednio: {nameOf(kind, previous)}
        </Link>
        <Link to={`/astrologia/${kind}/${ids[next]}`} className="text-link number-nav-next">
          Dalej: {nameOf(kind, next)}
        </Link>
      </nav>
    </main>
  );
}

function SignArticle({ index }: { index: number }) {
  const sign = SIGNS[index];
  const symbol = getSymbolById(`zodiak-${sign.id}`)!;
  const { name, inSign } = SIGN_NAMES[index];
  return (
    <Shell
      kind="znak"
      index={index}
      eyebrow={[elementOfSign(index), `Znak ${modalityOfSign(index)}`]}
      heading={name}
      lead={symbol.lead}
    >
      <div className="container two-columns symbol-body">
        <section>
          <h2>Charakter znaku</h2>
          {sign.essence.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <SymbolLink symbol={symbol} />
        </section>
        <dl className="definitions">
          {[
            ['Daty', `${sign.dates}. W różnych latach granica przesuwa się o dzień.`],
            ['Władca', sign.ruler],
            ['Oś', sign.axis],
            ['Relacje', sign.relations],
            ['Praca', sign.work],
            ['Rozwój', sign.growth],
          ].map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Question symbol={symbol} />
      <PersonalSection
        id="sign"
        title={`${name} u ciebie`}
        rows={(profile) => signRows(profile, index, new Date())}
      />
      <DefinitionSection
        id="planets"
        title={`Planety ${inSign}`}
        items={Object.entries(PLANETS_IN_SIGNS).map(([id, texts]) => ({
          term: id === 'ascendent' ? 'Ascendent' : PLANET_NAMES[id as PlanetId].name,
          text: texts[index],
          to: id === 'ascendent' ? undefined : `/astrologia/planeta/${id}`,
        }))}
      />
      <Cards symbol={symbol} intro={sign.tarot} from={`/astrologia/znak/${sign.id}`} />
    </Shell>
  );
}

function PlanetArticle({ index }: { index: number }) {
  const planet = PLANETS[index];
  const { name } = PLANET_NAMES[planet.id];
  const symbol = getSymbolById(`planeta-${planet.id}`)!;
  const inSigns = PLANETS_IN_SIGNS[planet.id as keyof typeof PLANETS_IN_SIGNS];
  return (
    <Shell
      kind="planeta"
      index={index}
      eyebrow={[`Planeta ${planet.group}`]}
      heading={name}
      lead={symbol.lead}
    >
      <div className="container two-columns symbol-body">
        <section>
          <h2>W horoskopie</h2>
          {planet.essence.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <SymbolLink symbol={symbol} />
        </section>
        <dl className="definitions">
          {[
            ['Sfera', planet.domain[0].toUpperCase() + planet.domain.slice(1)],
            ['Cykl', planet.cycle],
            ['Znaki', planet.dignity],
            ['Ruch wsteczny', planet.retrograde],
            ['Jako tranzyt', planet.transit],
          ].map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Question symbol={symbol} />
      <PersonalSection
        id="planet"
        title={`${name} u ciebie`}
        rows={(profile) => planetRows(profile, planet.id, new Date())}
      />
      {inSigns && (
        <DefinitionSection
          id="signs"
          title={`${name} w znakach`}
          items={inSigns.map((text, i) => ({
            term: SIGN_NAMES[i].name,
            text,
            to: `/astrologia/znak/${SIGN_NAMES[i].id}`,
          }))}
        />
      )}
      <DefinitionSection
        id="houses"
        title={`${name} w domach`}
        items={HOUSES.map((house) => ({
          term: `Dom ${ROMAN[house.number - 1]}`,
          text: house.planets[planet.id],
          to: `/astrologia/dom/${house.number}`,
        }))}
      />
      <Cards symbol={symbol} from={`/astrologia/planeta/${planet.id}`} />
    </Shell>
  );
}

function HouseArticle({ index }: { index: number }) {
  const house = HOUSES[index];
  const lore = HOUSE_LORE[index];
  return (
    <Shell
      kind="dom"
      index={index}
      eyebrow={[`Dom ${ROMAN[index]}`, `Dom ${house.kind}`]}
      heading={house.title}
      lead={house.lead}
    >
      <div className="container two-columns symbol-body">
        <section>
          <h2>Znaczenie</h2>
          {house.essence.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        <dl className="definitions">
          {[
            ['Tematy', house.topics[0].toUpperCase() + house.topics.slice(1)],
            ['Oś', house.axis],
            ['Dom pusty', house.empty],
            ['Dom pełen planet', lore.emphasis],
          ].map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section className="wash-strip" aria-labelledby="house-tradition">
        <div className="container two-columns">
          <div>
            <h2 id="house-tradition">W tradycji</h2>
            <p>
              {lore.latin}, czyli {lore.latinMeaning}. W astrologii hellenistycznej: {lore.place}.
            </p>
            <p>{lore.tradition}</p>
          </div>
          <div>
            <h2>Pytanie do siebie</h2>
            <p className="quote">{house.question}</p>
          </div>
        </div>
      </section>
      <PersonalSection
        id="house"
        title={`Dom ${ROMAN[index]} u ciebie`}
        rows={(profile) => houseRows(profile, house.number, new Date())}
      />
      <DefinitionSection
        id="planets"
        title="Planety w tym domu"
        items={PLANET_IDS.map((id) => ({
          term: PLANET_NAMES[id].name,
          text: house.planets[id],
          to: `/astrologia/planeta/${id}`,
        }))}
      />
      <DefinitionSection
        id="rulers"
        title="Władca domu w innych domach"
        note="Sprawdź, jaki znak rozpoczyna ten dom w twoim horoskopie i gdzie stoi jego władca. Kalkulator zrobi to za ciebie."
        items={HOUSE_LORE.map((target, i) => ({
          term: `W domu ${ROMAN[i]}`,
          text:
            i === index
              ? `${lore.theme} są u siebie. Ten dom sam zarządza swoimi sprawami.`
              : `${lore.theme} rozgrywają się ${target.arena}.`,
        }))}
      />
      <section className="container number-section">
        <div className="symbol-section-head">
          <h2 className="section-title">W rozkładzie kart</h2>
          <p>{house.tarot}</p>
          <Link to="/rozklady?rozklad=kosmogram" className="text-link">
            Rozłóż Kosmogram
          </Link>
        </div>
      </section>
    </Shell>
  );
}

function SymbolLink({ symbol }: { symbol: TarotSymbol }) {
  const { pathname } = useLocation();
  return (
    <Link
      to={`/symbole/${symbol.id}`}
      state={{ backTo: pathname, backLabel: 'Wróć do astrologii' }}
      className="text-link"
    >
      Hasło w słowniku symboli
    </Link>
  );
}

function Question({ symbol }: { symbol: TarotSymbol }) {
  return (
    <section className="wash-strip" aria-labelledby="astro-question">
      <div className="container two-columns">
        <dl className="symbol-poles">
          <div>
            <dt>Światło</dt>
            <dd>{symbol.light}</dd>
          </div>
          <div>
            <dt>Cień</dt>
            <dd>{symbol.shadow}</dd>
          </div>
        </dl>
        <div>
          <h2 id="astro-question">Pytanie do siebie</h2>
          <p className="quote">{symbol.question}</p>
        </div>
      </div>
    </section>
  );
}

interface DefinitionSectionProps {
  id: string;
  title: string;
  note?: string;
  items: Array<{ term: string; text: string; to?: string }>;
}

function DefinitionSection({ id, title, note, items }: DefinitionSectionProps) {
  return (
    <section className="container number-section is-definitions" aria-labelledby={`astro-${id}`}>
      <div className="symbol-section-head">
        <h2 id={`astro-${id}`} className="section-title">
          {title}
        </h2>
        {note && <p className="note">{note}</p>}
      </div>
      <dl className="definitions is-paired">
        {items.map((item) => (
          <div key={item.term}>
            <dt>
              {item.to ? (
                <Link to={item.to} className="text-link">
                  {item.term}
                </Link>
              ) : (
                item.term
              )}
            </dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Cards({ symbol, intro, from }: { symbol: TarotSymbol; intro?: string; from: string }) {
  const occurrences = getSymbolOccurrences(symbol);
  if (occurrences.length === 0) return null;
  return (
    <section className="wash-strip" aria-labelledby="astro-cards">
      <div className="container">
        <h2 id="astro-cards" className="section-title">
          Karty tarota
        </h2>
        {intro && <p className="cards-intro">{intro}</p>}
        <ul className="symbol-cards">
          {occurrences.map(({ card, heading, text }) => (
            <li key={card.id}>
              <Link
                to={`/karta/${card.slug}`}
                state={{ fromSearch: from, fromLabel: 'Wróć do astrologii' }}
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
                <p className="note">{heading}</p>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
