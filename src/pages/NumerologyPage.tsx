import { useEffect, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BirthNumbers } from '../components/BirthNumbers';
import { PersonalSection } from '../components/personal/PersonalSection';
import { NumberGrid } from '../components/diagrams/NumberGrid';
import { KnowledgeArticle } from '../components/KnowledgeArticle';
import { Tabs } from '../components/Tabs';
import { NumberRhythm } from '../components/numbers/NumberRhythm';
import { PairNumbers } from '../components/numbers/PairNumbers';
import { NameNumbers } from '../components/tools/NameNumbers';
import { NumberReducer } from '../components/tools/NumberReducer';
import {
  ARCANA_FAMILIES,
  COMPOUND_NUMBERS,
  NUMBER_GENITIVE,
  NUMBERS,
  type ArcanaFamily,
} from '../data/numerology';
import { NUMEROLOGY_BASICS, SPREAD_NUMBERS } from '../data/numerologyArticles';
import { getSymbolById } from '../data/symbols';
import { cardNumeral } from '../utils/cardLabels';
import { getArcanumByNumber, getNumberFamily } from '../utils/numerology';
import { numberIndexRows } from '../utils/personalRows';
import { getPersonalNumbers, useProfile } from '../utils/profile';
import { useSavedName } from '../utils/savedName';

const NUMEROLOGY_TABS = [
  { id: 'liczby' as const, label: 'Liczby' },
  { id: 'siatka' as const, label: 'Siatka kart' },
  { id: 'rodziny' as const, label: 'Rodziny arkanów' },
  { id: 'twoje' as const, label: 'Twoje liczby' },
  { id: 'rytm' as const, label: 'Rytm dni' },
  { id: 'imie' as const, label: 'Imię' },
  { id: 'dwoje' as const, label: 'Dwie osoby' },
  { id: 'rozklad' as const, label: 'W rozkładzie' },
  { id: 'podstawy' as const, label: 'Podstawy' },
];
/** Narzędzia stojące nad treścią rozdziałów. */
const TOOLS: Record<string, ReactNode> = {
  redukcja: <NumberReducer />,
  imie: <NameNumbers />,
};

type NumerologyTab = (typeof NUMEROLOGY_TABS)[number]['id'];

const LEADS: Record<NumerologyTab, string> = {
  liczby: 'Liczba mówi, na jakim etapie jest sprawa. Kolor mówi, której części życia dotyczy.',
  siatka:
    'Czterdzieści kart liczbowych naraz. Wybierz liczbę, by porównać kolory, albo kolor, by przejść jego drogę.',
  rodziny:
    'Wielkie Arkana, których numery po redukcji dają tę samą cyfrę, mają wspólne zadanie i różne sposoby jego wykonania.',
  twoje: 'Karta osobowości, karta duszy i karta roku, wyliczone z daty urodzenia.',
  rytm: 'Liczba dnia, miesiąca i roku. Sprawdź dziś albo poszukaj dnia pasującego do planów.',
  imie: 'Trzy liczby ukryte w literach i ich związek z drogą życia.',
  dwoje: 'Dwie daty urodzenia, wspólna karta i liczba relacji.',
  rozklad: 'Co mówią powtórzenia, ciągi, braki i suma, gdy karty leżą już na stole.',
  podstawy: 'Zasady redukcji, liczby mistrzowskie, karty dworskie, historia i granice tej metody.',
};

export function NumerologyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('dzial');
  const activeTab: NumerologyTab =
    NUMEROLOGY_TABS.find((tab) => tab.id === requested)?.id ?? 'liczby';
  const currentUrl = activeTab === 'liczby' ? '/numerologia' : `/numerologia?dzial=${activeTab}`;

  useEffect(() => {
    document.title = 'Numerologia | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', currentUrl);
    } catch {
      // ignore storage errors
    }
  }, [currentUrl]);

  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-head">
          <h1>Numerologia</h1>
          <p className="lead">{LEADS[activeTab]}</p>
        </div>
        <Tabs
          items={NUMEROLOGY_TABS}
          value={activeTab}
          onChange={(id) => setSearchParams(id === 'liczby' ? {} : { dzial: id }, { replace: true })}
          label="Działy numerologii"
          idPrefix="numerologia"
        />
      </div>

      <div
        id="numerologia-panel"
        role="tabpanel"
        aria-labelledby={`numerologia-tab-${activeTab}`}
      >
        {activeTab === 'liczby' && <NumberIndex />}
        {activeTab === 'siatka' && <NumberGrid />}
        {activeTab === 'rodziny' && (
          <div className="container knowledge">
            {ARCANA_FAMILIES.map((family) => (
              <Family key={family.root} family={family} />
            ))}
          </div>
        )}
        {activeTab === 'twoje' && <BirthNumbers />}
        {activeTab === 'rytm' && <NumberRhythm />}
        {activeTab === 'dwoje' && <PairNumbers />}
        {activeTab === 'imie' && (
          <div className="container birth-section">
            <NameNumbers />
          </div>
        )}
        {(activeTab === 'rozklad' || activeTab === 'podstawy') && (
          <div className="container knowledge">
            {(activeTab === 'rozklad' ? SPREAD_NUMBERS : NUMEROLOGY_BASICS).map((section) => (
              <KnowledgeArticle key={section.id} section={section} tool={TOOLS[section.id]} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

/** Arkan o danym numerze; dwadzieścia dwa to znów Głupiec. */
function ArcanumThumb({ value }: { value: number }) {
  return (
    <img
      src={getArcanumByNumber(value).image}
      alt=""
      width={300}
      height={500}
      loading="lazy"
      className="card-img"
    />
  );
}

function NumberIndex() {
  const name = useSavedName();
  const profile = useProfile();
  const [today] = useState(() => new Date());
  const own = profile ? getPersonalNumbers(profile, name, today) : [];
  const rolesOf = (value: number) =>
    own
      .filter((item) => item.value === value)
      .map(({ role }) => role)
      .join(', ');
  return (
    <>
      <PersonalSection
        id="numbers"
        title="Twoje liczby"
        rows={(saved) => numberIndexRows(saved, name, today)}
        invitation="Zapisz datę urodzenia, a zobaczysz tu swoje liczby."
        missing={name.trim() ? null : 'Dodaj imię, a dojdzie jeszcze liczba imienia.'}
      />
      <section className="container number-section" aria-labelledby="liczby-cykl">
        <h2 id="liczby-cykl" className="section-title">
          Cykl od zera do dziesięciu
        </h2>
        <ul className="number-list">
          {NUMBERS.map((entry) => (
            <li key={entry.value}>
              <Link to={`/numerologia/${entry.value}`} className="number-entry has-card">
                <ArcanumThumb value={entry.value} />
                <span className="symbol-entry">
                  <span className="number-figure">{entry.value}</span>
                  <span className="symbol-entry-name">{entry.theme}</span>
                  <span className="note">{getSymbolById(`liczba-${entry.value}`)!.lead}</span>
                  {rolesOf(entry.value) && (
                    <span className="own-note">U ciebie: {rolesOf(entry.value)}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wash-strip" aria-labelledby="liczby-zlozone">
        <div className="container">
          <h2 id="liczby-zlozone" className="section-title">
            Liczby od 11 do 22
          </h2>
          <ul className="number-list is-compound">
            {COMPOUND_NUMBERS.map((item) => {
              const card = getArcanumByNumber(item.value);
              return (
                <li key={item.value} className="number-entry has-card">
                  <ArcanumThumb value={item.value} />
                  <div className="text-block">
                    <span className="number-figure">{item.value}</span>
                    <h3 id={`liczba-${item.value}`}>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link
                      to={`/karta/${card.slug}`}
                      state={{ fromSearch: '/numerologia', fromLabel: 'Wróć do numerologii' }}
                      className="text-link"
                    >
                      {card.name}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

function Family({ family }: { family: ArcanaFamily }) {
  const { majors } = getNumberFamily(family.root);
  const headingId = `rodzina-${family.root}`;
  const isOwn = useProfile()?.numbers.root === family.root;
  return (
    <section className="knowledge-section" aria-labelledby={headingId}>
      <div className="text-block">
        <p className="note">Rodzina {NUMBER_GENITIVE[family.root]}</p>
        <h2 id={headingId} className="serif-title">
          {family.title}
        </h2>
        <p className="note">{majors.map((card) => card.number).join(', ')}</p>
        {isOwn && (
          <p>
            <Link to="/numerologia?dzial=twoje" className="own-note">
              To twoja rodzina
            </Link>
          </p>
        )}
      </div>
      <div className="family-body">
        <div className="deck-links is-start">
          {majors.map((card) => (
            <Link
              key={card.id}
              to={`/karta/${card.slug}`}
              state={{
                fromSearch: '/numerologia?dzial=rodziny',
                fromLabel: 'Wróć do rodzin arkanów',
              }}
              className="deck-link"
            >
              <img src={card.image} alt="" loading="lazy" className="card-img" />
              <span className="caption">
                <span className="caption-numeral">{cardNumeral(card)}</span>
                <span className="caption-name">{card.name}</span>
              </span>
            </Link>
          ))}
        </div>
        {family.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          <strong>Pytanie.</strong> {family.question}
        </p>
        <Link
          to={`/numerologia/${family.root}`}
          state={{ backTo: '/numerologia?dzial=rodziny', backLabel: 'Wróć do rodzin arkanów' }}
          className="text-link"
        >
          Poznaj liczbę {family.root}
        </Link>
      </div>
    </section>
  );
}
