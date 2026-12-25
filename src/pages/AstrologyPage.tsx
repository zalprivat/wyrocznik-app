import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MoonPage } from '../components/moon/MoonPage';
import { PersonalCards } from '../components/personal/PersonalCards';
import { PersonalSection } from '../components/personal/PersonalSection';
import { DecanWheel } from '../components/diagrams/DecanWheel';
import { HoroscopeCalculator } from '../components/HoroscopeCalculator';
import { MoreHoroscopes } from '../components/horoscopes/MoreHoroscopes';
import { KnowledgeArticle } from '../components/KnowledgeArticle';
import { SkyToday } from '../components/SkyToday';
import { Tabs } from '../components/Tabs';
import { SignPair } from '../components/tools/SignPair';
import { ASPECT_INFO, ASPECT_NOTES, ASTRO_BASICS, ASTRO_TAROT } from '../data/astrology/articles';
import {
  PLANET_NAMES,
  ROMAN,
  SIGN_NAMES,
  elementOfSign,
  modalityOfSign,
} from '../data/astrology/basics';
import { HOUSE_ARTICLES } from '../data/astrology/houseLore';
import { HOUSES } from '../data/astrology/houses';
import { PLANETS } from '../data/astrology/planets';
import { SIGNS } from '../data/astrology/signs';
import { getSymbolById } from '../data/symbols';
import { getDecan, getSignCard } from '../utils/astrology';
import {
  aspectRows,
  houseNote,
  leadingPlanets,
  mainHouses,
  mainSigns,
  planetNote,
  signNote,
} from '../utils/personalRows';
import { useProfile } from '../utils/profile';

const ASTROLOGY_TABS = [
  { id: 'horoskop' as const, label: 'Horoskop' },
  { id: 'horoskopy' as const, label: 'Dzień i relacje' },
  { id: 'niebo' as const, label: 'Niebo dziś' },
  { id: 'ksiezyc' as const, label: 'Księżyc' },
  { id: 'kolo' as const, label: 'Koło roku' },
  { id: 'znaki' as const, label: 'Znaki' },
  { id: 'planety' as const, label: 'Planety' },
  { id: 'domy' as const, label: 'Domy' },
  { id: 'aspekty' as const, label: 'Aspekty' },
  { id: 'tarot' as const, label: 'Astrologia i tarot' },
  { id: 'podstawy' as const, label: 'Podstawy' },
];
type AstrologyTab = (typeof ASTROLOGY_TABS)[number]['id'];

const LEADS: Record<AstrologyTab, string> = {
  horoskop:
    'Podaj datę, godzinę i miejsce urodzenia, a zobaczysz koło horoskopu, jego opis i odpowiadające mu karty.',
  horoskopy:
    'Co mówi niebo na dziś, jakie okresy trwają, jak spotykają się dwa horoskopy i gdzie leżą punkty osobiste.',
  niebo: 'Gdzie są dziś planety, w jakiej fazie jest Księżyc i która karta patronuje tej dekadzie.',
  ksiezyc: 'Faza na dziś i na każdy inny dzień, nastrój znaku i to, co Księżyc mówi o tobie.',
  kolo: 'Rok podzielony na trzydzieści sześć dekad, a każda ma swoją kartę. Obróć koło albo wybierz dzień.',
  znaki: 'Dwanaście sposobów działania. Znak mówi, jak planeta się wyraża.',
  planety: 'Dziesięć sił i potrzeb. Planeta mówi, co w tobie działa.',
  domy: 'Dwanaście dziedzin życia. Dom mówi, gdzie coś się rozgrywa.',
  aspekty: 'Kąty między planetami pokazują, które siły sobie pomagają, a które się ścierają.',
  tarot: 'Jak znaki, planety i dekady łączą się z kartami.',
  podstawy: 'Z czego składa się horoskop, jak jest liczony i jakie ma granice.',
};

const ARTICLES = { tarot: ASTRO_TAROT, podstawy: ASTRO_BASICS };

export function AstrologyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('dzial');
  const activeTab: AstrologyTab =
    ASTROLOGY_TABS.find((tab) => tab.id === requested)?.id ?? 'horoskop';
  const currentUrl = activeTab === 'horoskop' ? '/astrologia' : `/astrologia?dzial=${activeTab}`;

  useEffect(() => {
    document.title = 'Astrologia | Wyrocznik';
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
          <h1>Astrologia</h1>
          <p className="lead">{LEADS[activeTab]}</p>
        </div>
        <Tabs
          items={ASTROLOGY_TABS}
          value={activeTab}
          onChange={(id) =>
            setSearchParams(id === 'horoskop' ? {} : { dzial: id }, { replace: true })
          }
          label="Działy astrologii"
          idPrefix="astrologia"
        />
      </div>

      <div id="astrologia-panel" role="tabpanel" aria-labelledby={`astrologia-tab-${activeTab}`}>
        {activeTab === 'horoskop' && <HoroscopeCalculator />}
        {activeTab === 'horoskopy' && <MoreHoroscopes />}
        {activeTab === 'niebo' && <SkyToday />}
        {activeTab === 'ksiezyc' && <MoonPage />}
        {activeTab === 'kolo' && <DecanWheel />}
        {activeTab === 'znaki' && <SignIndex />}
        {activeTab === 'planety' && <PlanetIndex />}
        {activeTab === 'domy' && <HouseIndex />}
        {activeTab === 'aspekty' && (
          <PersonalSection
            id="aspects"
            title="Twoje najsilniejsze aspekty"
            rows={aspectRows}
            invitation="Zapisz datę urodzenia, a zobaczysz tu swoje najdokładniejsze aspekty."
          />
        )}
        {activeTab === 'tarot' && <PersonalCards />}
        {activeTab === 'aspekty' && (
          <div className="container knowledge">
            <KnowledgeArticle
              section={{
                id: 'dwa-znaki',
                title: 'Porównaj dwa znaki',
                intro:
                  'Aspekt bierze się z odległości między znakami. Wskaż dwa na kole albo wybierz je z listy i zobacz, jak ze sobą rozmawiają.',
              }}
              tool={<SignPair />}
            />
            {Object.entries(ASPECT_INFO).map(([id, aspect]) => (
              <section key={aspect.name} className="knowledge-section" aria-label={aspect.name}>
                <div className="text-block">
                  <h2 id={`aspekt-${id}`} className="serif-title">
                    {aspect.name}
                  </h2>
                  <p className="note">
                    {aspect.angle}, aspekt {aspect.tone}
                  </p>
                </div>
                <div className="family-body">
                  {aspect.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
            <KnowledgeArticle section={ASPECT_NOTES} />
          </div>
        )}
        {(activeTab === 'tarot' || activeTab === 'podstawy') && (
          <div className="container knowledge">
            {ARTICLES[activeTab].map((section) => (
              <KnowledgeArticle key={section.id} section={section} />
            ))}
            {activeTab === 'tarot' && <DecanTable />}
          </div>
        )}
      </div>
    </main>
  );
}

function SignIndex() {
  const profile = useProfile();
  return (
    <>
      <PersonalSection
        id="signs"
        title="Twoje znaki"
        rows={mainSigns}
        invitation="Zapisz datę urodzenia, a zobaczysz tu swój znak Słońca i Księżyca."
      />
      <section className="container number-section" aria-label="Znaki zodiaku">
        <ul className="symbol-cards">
          {SIGNS.map((sign, i) => {
            const card = getSignCard(i);
            return (
              <li key={sign.id}>
                <img
                  src={card.image}
                  alt=""
                  width={300}
                  height={500}
                  loading="lazy"
                  className="card-img"
                />
                <div className="text-block">
                  <h2>
                    <Link to={`/astrologia/znak/${sign.id}`} className="text-link index-link">
                      {SIGN_NAMES[i].name}
                    </Link>
                  </h2>
                  <p className="note">
                    {sign.dates}, {elementOfSign(i).toLowerCase()}, znak {modalityOfSign(i)}
                  </p>
                  {profile && <OwnNote>{signNote(profile, i)}</OwnNote>}
                  <p>{getSymbolById(`zodiak-${sign.id}`)!.lead}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

function PlanetIndex() {
  const profile = useProfile();
  return (
    <>
      <PersonalSection
        id="planets"
        title="Twoja planeta"
        rows={leadingPlanets}
        invitation="Zapisz datę urodzenia, a zobaczysz tu planetę swojego znaku."
      />
      <section className="container number-section" aria-label="Planety">
        <ul className="symbol-list">
          {PLANETS.map((planet) => (
            <li key={planet.id}>
              <Link to={`/astrologia/planeta/${planet.id}`} className="symbol-entry">
                <span className="symbol-entry-name">{PLANET_NAMES[planet.id].name}</span>
                <span>{planet.domain[0].toUpperCase() + planet.domain.slice(1)}</span>
                <span className="note">{planet.cycle}</span>
                {profile && <OwnNote>{planetNote(profile, planet.id)}</OwnNote>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function HouseIndex() {
  const profile = useProfile();
  return (
    <>
      <PersonalSection
        id="houses"
        title="Twoje domy"
        rows={mainHouses}
        invitation="Zapisz datę, godzinę i miejsce urodzenia, a zobaczysz tu swoje domy."
      />
      <section className="container number-section" aria-label="Domy horoskopu">
        <ul className="number-list">
          {HOUSES.map((house) => (
            <li key={house.number}>
              <Link to={`/astrologia/dom/${house.number}`} className="number-entry is-wide">
                <span className="number-figure">{ROMAN[house.number - 1]}</span>
                <span className="symbol-entry">
                  <span className="symbol-entry-name">{house.title}</span>
                  <span className="note">{house.lead}</span>
                  {profile && <OwnNote>{houseNote(profile, house.number)}</OwnNote>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="wash-strip">
        <div className="container knowledge is-inset">
          {HOUSE_ARTICLES.map((section) => (
            <KnowledgeArticle key={section.id} section={section} />
          ))}
        </div>
      </div>
    </>
  );
}

/** Dopisek „u ciebie” przy haśle na liście. */
const OwnNote = ({ children }: { children: string }) =>
  children ? <span className="own-note">U ciebie: {children}</span> : null;

function DecanTable() {
  return (
    <section className="knowledge-section" aria-labelledby="dekady">
      <h2 id="dekady" className="serif-title">
        Karty trzydziestu sześciu dekad
      </h2>
      <table className="flat-table">
        <caption className="sr-only">Znaki, ich dekady i karty</caption>
        <thead>
          <tr>
            {['Znak', '1–10°', '11–20°', '21–30°'].map((head) => (
              <th key={head} scope="col" className="meta-label">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIGN_NAMES.map((sign, i) => (
            <tr key={sign.id}>
              <th scope="row">{sign.name}</th>
              {[0, 10, 20].map((offset) => {
                const { card, ruler } = getDecan(i * 30 + offset + 5);
                return (
                  <td key={offset}>
                    <Link
                      to={`/karta/${card.slug}`}
                      state={{
                        fromSearch: '/astrologia?dzial=tarot',
                        fromLabel: 'Wróć do astrologii',
                      }}
                      className="text-link"
                    >
                      {card.name}
                    </Link>
                    <span className="definition-sub">{PLANET_NAMES[ruler].name}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
