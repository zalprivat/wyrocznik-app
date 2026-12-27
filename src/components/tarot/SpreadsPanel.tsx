import { Link, useSearchParams } from 'react-router-dom';
import { useAiChat } from '../../ai/chat';
import { CATALOG_CONTEXT } from '../../ai/contexts';
import { SPREAD_GUIDES } from '../../data/spreadGuides';
import { TAROT_SPREADS } from '../../data/spreads';
import type { SpreadCategory } from '../../types/spreads';
import { formatCardsPl } from '../../utils/cardLabels';
import { tarotUrl } from '../../utils/tarotUrl';
import { AiPanel } from '../AiPanel';
import { Eyebrow } from '../Eyebrow';
import { SpreadMiniDiagram } from '../spreads/SpreadMiniDiagram';
import { FilterBar } from './FilterBar';

type SpreadFilter = 'Wszystkie' | SpreadCategory;

const FILTERS: Array<{ id: SpreadFilter; label: string }> = (
  [
    'Wszystkie',
    'Codzienny wgląd',
    'Decyzja i odpowiedź',
    'Oś czasu',
    'Diagnoza i rada',
    'Relacje i harmonia',
    'Duchowość i rozwój',
    'Cykl i przestrzeń',
  ] as const
).map((category) => ({ id: category, label: category }));

const SIZES = [
  { id: 'dowolna', label: 'Dowolna', min: 1, max: 99 },
  { id: 'mala', label: 'Do 4 kart', min: 1, max: 4 },
  { id: 'srednia', label: 'Od 5 do 7 kart', min: 5, max: 7 },
  { id: 'duza', label: 'Od 8 do 10 kart', min: 8, max: 10 },
  { id: 'pelna', label: 'Ponad 10 kart', min: 11, max: 99 },
];

export function SpreadsPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = FILTERS.find(({ id }) => id === searchParams.get('rodzaj'))?.id ?? 'Wszystkie';
  const size = SIZES.find(({ id }) => id === searchParams.get('liczba')) ?? SIZES[0];
  const spreads = TAROT_SPREADS.filter(
    (spread) =>
      (filter === 'Wszystkie' || spread.category === filter) &&
      spread.slots.length >= size.min &&
      spread.slots.length <= size.max
  );

  function setParam(name: string, value: string | null) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true });
  }

  return (
    <div className="container">
      <FilterBar
        label="Przeznaczenie"
        options={FILTERS}
        value={filter}
        onChange={(id) => setParam('rodzaj', id === 'Wszystkie' ? null : id)}
      >
        <div className="filter-field">
          <label htmlFor="spread-size">Liczba kart</label>
          <select
            id="spread-size"
            className="field"
            value={size.id}
            onChange={(e) => setParam('liczba', e.target.value === SIZES[0].id ? null : e.target.value)}
          >
            {SIZES.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </FilterBar>
      <SpreadAdvisor />
      {spreads.length === 0 ? (
        <p>Nie ma tu rozkładu o takiej liczbie kart. Zmień jeden z wyborów.</p>
      ) : (
        <div className="spread-grid">
          {spreads.map((spread) => (
            <Link
              key={spread.id}
              to={`/rozklady?rozklad=${spread.id}`}
              id={`spread-card-${spread.id}`}
              className="spread-tile"
            >
              <SpreadMiniDiagram spread={spread} />
              <Eyebrow parts={[spread.category, formatCardsPl(spread.slots.length)]} />
              <h2 className="serif-title">{spread.name}</h2>
              <p>{spread.purpose}</p>
              <p className="note">{SPREAD_GUIDES[spread.id].when}</p>
            </Link>
          ))}
        </div>
      )}
      <p className="note panel-source">
        Rozkłady na podstawie książek Skye Alexander, Alli Alicji Chrzanowskiej, Wojciecha Jóźwiaka i
        Brigit Esselmont
      </p>
    </div>
  );
}

function SpreadAdvisor() {
  const ai = useAiChat({ context: CATALOG_CONTEXT });
  if (ai.status === 'unavailable') return null;
  return (
    <details className="table-settings spread-advisor">
      <summary>Dobierz rozkład do pytania z AI</summary>
      <AiPanel
        ai={ai}
        questions={[
          {
            label: 'Pomóż mi ułożyć pytanie',
            prompt:
              'Pomóż osobie ułożyć dobre pytanie do kart. Zapytaj krótko, czego dotyczy sprawa i co chce z niej wynieść. Po odpowiedzi zaproponuj dwa otwarte pytania i pasujący rozkład.',
          },
        ]}
        placeholder="Opisz sprawę, na przykład: waham się, czy zmienić pracę"
        sends="Do AI trafiają tylko opis sprawy i lista rozkładów."
        backUrl={tarotUrl('rozklady')}
      />
    </details>
  );
}
