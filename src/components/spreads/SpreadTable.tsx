import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CARDS_BY_SLUG } from '../../data';
import { SPREAD_GUIDES } from '../../data/spreadGuides';
import type { PlacedCard, PlacedCardsMap, SpreadSlot, TarotSpread } from '../../types/spreads';
import { formatCardsPl } from '../../utils/cardLabels';
import { drawCards } from '../../utils/deck';
import {
  addReading,
  deleteReading,
  emptyTable,
  loadDraft,
  saveDraft,
  loadReadings,
  updateReading,
  watchTable,
  type SavedReading,
  type TableState,
} from '../../utils/readings';
import { withVariant } from '../../utils/spreadVariant';
import { analyzeSpread } from '../../utils/spreadAnalysis';
import { READING_AREAS, type ReadingArea } from '../../utils/spreadInsights';
import { Eyebrow } from '../Eyebrow';
import { SpreadCardPickerModal } from '../SpreadCardPickerModal';
import { SlotPanel } from './SlotPanel';
import { SpreadBoard, type DealtCards } from './SpreadBoard';
import { SpreadGuideSection } from './SpreadGuideSection';
import { SpreadReading, type ReadingTab } from './SpreadReading';
import { TableControls } from './TableControls';
import { VariantPicker } from './VariantPicker';
import { IconField } from '../IconField';
import { tarotUrl } from '../../utils/tarotUrl';

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/** Przewija dopiero po odświeżeniu widoku, gdy element już istnieje. */
function scrollToElement(id: string, block: ScrollLogicalPosition) {
  requestAnimationFrame(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ block, behavior: calm ? 'auto' : 'smooth' });
  });
}

interface SpreadTableProps {
  spread: TarotSpread;
  /** Odczyt z historii; bez niego stół zapisuje się jako roboczy. */
  reading?: SavedReading;
}

export function SpreadTable({ spread: baseSpread, reading }: SpreadTableProps) {
  const guide = SPREAD_GUIDES[baseSpread.id];
  const navigate = useNavigate();
  const [table, setTable] = useState<TableState>(
    () => reading ?? loadDraft(baseSpread, guide.uprightOnly)
  );
  const spread = useMemo(
    () => withVariant(baseSpread, table.variant),
    [baseSpread, table.variant]
  );
  const [undoStack, setUndoStack] = useState<Array<Partial<TableState>>>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [picker, setPicker] = useState<{ slot: SpreadSlot; clarifier: boolean } | null>(null);
  const [message, setMessage] = useState('');
  const [readingTab, setReadingTab] = useState<ReadingTab>('karty');
  const [dealt, setDealt] = useState<DealtCards>({});
  const [revealInTurn, setRevealInTurn] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  /** Pamięć jest pełna lub wyłączona, więc zmiany zostają tylko na ekranie. */
  const [isUnsaved, setIsUnsaved] = useState(false);
  const isSaving = useRef(false);
  const readingId = reading?.id;
  const { placed } = table;

  const spreadUrl = `/rozklady?rozklad=${spread.id}${readingId ? `&odczyt=${readingId}` : ''}`;

  useEffect(() => {
    setIsUnsaved(!(readingId ? updateReading(readingId, table) : saveDraft(spread.id, table)));
  }, [spread.id, readingId, table]);

  // To samo w drugim oknie: ostatnia zmiana wygrywa, zamiast po cichu przepaść.
  useEffect(
    () =>
      watchTable(baseSpread.id, readingId, () => {
        const next = readingId
          ? loadReadings().find((item) => item.id === readingId)
          : loadDraft(baseSpread, guide.uprightOnly);
        if (next) setTable(next);
      }),
    [baseSpread, readingId, guide.uprightOnly]
  );

  const orderedSlots = useMemo(
    () => [...spread.slots].sort((a, b) => a.position - b.position),
    [spread]
  );
  const analysis = useMemo(() => analyzeSpread(spread, placed), [spread, placed]);

  const usedSlugs = useMemo(() => {
    const used = new Set<string>(guide.removed);
    if (table.significator) used.add(table.significator);
    for (const entry of Object.values(placed)) {
      if (!entry) continue;
      used.add(entry.slug);
      if (entry.clarifier) used.add(entry.clarifier.slug);
    }
    return used;
  }, [placed, table.significator, guide]);

  const entries = orderedSlots.map((slot) => placed[slot.position]);
  const placedCount = entries.filter(Boolean).length;
  const hiddenCount = entries.filter((entry) => entry?.hidden).length;
  const emptySlots = orderedSlots.filter((slot) => !placed[slot.position]);
  if (guide.fromLast) emptySlots.reverse();

  const selectedSlot = orderedSlots.find((slot) => slot.position === selected);
  const selectedEntry = selectedSlot && placed[selectedSlot.position];

  function change(changes: Partial<TableState>) {
    setTable((prev) => ({ ...prev, ...changes }));
  }

  /** Zmienia karty na stole i pozwala cofnąć tę zmianę. */
  function changeCards(next: PlacedCardsMap) {
    setUndoStack((prev) => [...prev, { placed, startedAt: table.startedAt }]);
    setMessage('');
    setRevealInTurn(false);
    change({ placed: next, startedAt: table.startedAt || new Date().toISOString() });
  }

  function changeEntry(position: number, entry: PlacedCard | undefined) {
    const next = { ...placed };
    if (entry) next[position] = entry;
    else delete next[position];
    changeCards(next);
  }

  function handleUndo() {
    const last = undoStack[undoStack.length - 1];
    if (!last) return;
    setUndoStack((prev) => prev.slice(0, -1));
    setMessage('');
    change(last);
  }

  function handleClear() {
    const { startedAt, intention, note, chat, summary } = table;
    setUndoStack((prev) => [...prev, { placed, startedAt, intention, note, chat, summary }]);
    change({
      placed: {},
      startedAt: '',
      intention: '',
      note: '',
      chat: undefined,
      summary: undefined,
    });
    setSelected(null);
    setMessage('Stół jest pusty. Jeśli to pomyłka, wybierz „Cofnij”.');
  }

  function draw(slots: SpreadSlot[]) {
    const drawn = drawCards(slots.length, table.deck, usedSlugs, table.withReversed);
    if (drawn.length > 0) {
      const next = { ...placed };
      drawn.forEach((card, i) => {
        next[slots[i].position] = { ...card, ...(table.faceDown && { hidden: true }) };
      });
      changeCards(next);
      setDealt((prev) => {
        const id = Math.max(0, ...Object.values(prev).map((deal) => deal?.id ?? 0)) + 1;
        const batch = drawn.map((_, order) => [slots[order].position, { id, order }]);
        return { ...prev, ...Object.fromEntries(batch) };
      });
      if (slots.length === 1) setSelected(slots[0].position);
    }
    if (drawn.length < slots.length) {
      setMessage('W wybranej talii zabrakło kart. Zmień talię w ustawieniach stołu.');
    }
  }

  function drawClarifier(position: number) {
    const entry = placed[position];
    if (!entry) return;
    const [card] = drawCards(1, table.deck, usedSlugs, table.withReversed);
    if (card) changeEntry(position, { ...entry, clarifier: card });
    else setMessage('W wybranej talii zabrakło kart. Zmień talię w ustawieniach stołu.');
  }

  function revealAll() {
    const next: PlacedCardsMap = {};
    for (const [position, entry] of Object.entries(placed)) {
      next[Number(position)] = entry && { ...entry, hidden: undefined };
    }
    changeCards(next);
    setRevealInTurn(true);
  }

  function selectSlot(slot: SpreadSlot) {
    const entry = placed[slot.position];
    setSelected(slot.position);
    if (!entry) {
      setPicker({ slot, clarifier: false });
      return;
    }
    if (entry.hidden) changeEntry(slot.position, { ...entry, hidden: undefined });
    scrollToElement('slot-panel', 'nearest');
  }

  function moveSelection(step: 1 | -1) {
    const index = orderedSlots.findIndex((slot) => slot.position === selected);
    const next = orderedSlots[(index + step + orderedSlots.length) % orderedSlots.length];
    setSelected(next.position);
  }

  function openReading(position: number) {
    setReadingTab('karty');
    scrollToElement(`odczyt-${position}`, 'start');
  }

  function handlePicked(card: { slug: string; isReversed: boolean }) {
    if (!picker) return;
    const { slot, clarifier } = picker;
    const entry = placed[slot.position];
    changeEntry(
      slot.position,
      clarifier && entry ? { ...entry, clarifier: card } : { clarifier: entry?.clarifier, ...card }
    );
    setPicker(null);
  }

  function handleSave() {
    // Drugie kliknięcie, zanim strona się przełączy, zapisałoby odczyt ponownie.
    if (isSaving.current) return;
    isSaving.current = true;
    const id = addReading(spread.id, table);
    if (!id) {
      isSaving.current = false;
      setMessage('Nie udało się zapisać odczytu. Pamięć przeglądarki jest pełna lub wyłączona.');
      scrollToElement('table-message', 'center');
      return;
    }
    const { deck, withReversed, faceDown, variant } = table;
    saveDraft(spread.id, {
      ...emptyTable(guide.uprightOnly),
      deck,
      withReversed,
      faceDown,
      variant,
    });
    navigate(`/rozklady?rozklad=${spread.id}&odczyt=${id}`);
  }

  function handleDelete() {
    if (!readingId) return;
    deleteReading(readingId);
    navigate(tarotUrl('dziennik'), { replace: true });
  }

  const pickerEntry = picker && placed[picker.slot.position];
  const pickerCard = picker?.clarifier ? pickerEntry?.clarifier : pickerEntry || undefined;

  return (
    <main className="page">
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to={tarotUrl('rozklady')} id="back-to-spreads-list">
                  Rozkłady
                </Link>
              </li>
              {reading && (
                <li>
                  <Link to={tarotUrl('dziennik')}>Dziennik</Link>
                </li>
              )}
              <li aria-current="page">{spread.name}</li>
            </ol>
          </nav>
          <div className="spread-progress">
            <span id="spread-progress-indicator" role="status">
              Ułożono {placedCount} z {spread.slots.length}
            </span>
            {reading ? (
              <>
                <Link to={`/rozklady?rozklad=${spread.id}`} className="text-link">
                  Nowy odczyt
                </Link>
                <button
                  type="button"
                  id="delete-reading"
                  className="text-btn"
                  onClick={() => (confirmDelete ? handleDelete() : setConfirmDelete(true))}
                  onBlur={() => setConfirmDelete(false)}
                >
                  {confirmDelete ? 'Potwierdź usunięcie' : 'Usuń odczyt'}
                </button>
              </>
            ) : (
              placedCount > 0 && (
                <>
                  <button
                    type="button"
                    id="save-reading"
                    className="text-btn"
                    onClick={handleSave}
                  >
                    Zapisz odczyt
                  </button>
                  <button
                    type="button"
                    id="clear-spread-btn"
                    className="text-btn"
                    onClick={handleClear}
                  >
                    Wyczyść rozkład
                  </button>
                </>
              )
            )}
          </div>
        </div>

        <div className="page-head">
          <Eyebrow parts={[spread.category, formatCardsPl(spread.slots.length)]} />
          <h1>{spread.name}</h1>
          <p className="lead">{spread.purpose}</p>
          <p>{spread.description}</p>
          <p className="note">
            {reading
              ? `Zapisano ${DATE.format(new Date(reading.savedAt))}.${isUnsaved ? '' : ' Zmiany i notatki zapisują się same.'}`
              : `Na podstawie: ${spread.source}`}
          </p>
          {isUnsaved && (
            <p className="storage-warning" role="alert">
              Zmiany nie zapisują się, bo pamięć przeglądarki jest pełna lub wyłączona. Skopiuj notatki,
              zanim zamkniesz stronę. Miejsce zwolni usunięcie starych odczytów.
            </p>
          )}
        </div>

        <section className="spread-workspace" aria-label="Stół rozkładu">
          <div>
            <TableControls
              table={table}
              chosen={guide.chosen === true}
              emptyCount={emptySlots.length}
              hiddenCount={hiddenCount}
              canUndo={undoStack.length > 0}
              message={message}
              usedSlugs={usedSlugs}
              onDraw={(count) => draw(emptySlots.slice(0, count))}
              onRevealAll={revealAll}
              onUndo={handleUndo}
              onChange={change}
            />
            <SpreadBoard
              spread={spread}
              placed={placed}
              selected={selected}
              dealt={dealt}
              revealInTurn={revealInTurn}
              onSelect={selectSlot}
            />
            {selectedSlot ? (
              <SlotPanel
                spread={spread}
                slot={selectedSlot}
                entry={selectedEntry}
                reading={analysis.slotAnalyses.find((r) => r.slot.position === selected)}
                area={table.area}
                canDraw={!guide.chosen}
                onPick={() => setPicker({ slot: selectedSlot, clarifier: false })}
                onReveal={() =>
                  selectedEntry &&
                  changeEntry(selectedSlot.position, { ...selectedEntry, hidden: undefined })
                }
                onRotate={() =>
                  selectedEntry &&
                  changeEntry(selectedSlot.position, {
                    ...selectedEntry,
                    isReversed: !selectedEntry.isReversed,
                  })
                }
                onRemove={() => changeEntry(selectedSlot.position, undefined)}
                onDrawClarifier={() => drawClarifier(selectedSlot.position)}
                onPickClarifier={() => setPicker({ slot: selectedSlot, clarifier: true })}
                onRemoveClarifier={() =>
                  selectedEntry &&
                  changeEntry(selectedSlot.position, { ...selectedEntry, clarifier: undefined })
                }
                onMove={moveSelection}
                onOpenReading={() => openReading(selectedSlot.position)}
              />
            ) : (
              placedCount > 0 && (
                <p className="note">Wskaż kartę na stole, aby zobaczyć omówienie jej miejsca.</p>
              )
            )}
          </div>

          <aside className="spread-side">
            {spread.variants && (
              <VariantPicker
                variants={spread.variants}
                value={table.variant}
                onChange={(variant) => change({ variant })}
              />
            )}
            <div className="spread-intention">
              <h2>
                <label htmlFor="spread-intention-input">Twoja intencja lub pytanie</label>
              </h2>
              <IconField kind="write">
                <input
                  id="spread-intention-input"
                  data-agent=""
                  type="text"
                  className="field"
                  placeholder="Wpisz pytanie (opcjonalnie)"
                  value={table.intention}
                  onChange={(e) => change({ intention: e.target.value })}
                />
              </IconField>
              <ul className="sample-questions" aria-label="Przykładowe pytania">
                {spread.sampleQuestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => change({ intention: q })}
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="spread-intention">
              <h2>
                <label htmlFor="spread-area">Czego dotyczy pytanie</label>
              </h2>
              <select
                id="spread-area"
                className="field"
                value={table.area}
                onChange={(e) => change({ area: e.target.value as ReadingArea })}
              >
                {READING_AREAS.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.label}
                  </option>
                ))}
              </select>
              <p className="note">Omówienie każdej karty pokaże jej znaczenie w tym obszarze.</p>
            </div>

            <h2>Miejsca w rozkładzie</h2>
            <ol className="slot-legend">
              {orderedSlots.map((slot) => {
                const entry = placed[slot.position];
                const card = entry && CARDS_BY_SLUG[entry.slug];
                return (
                  <li key={slot.position}>
                    <button type="button" onClick={() => selectSlot(slot)}>
                      <span className="legend-number">{slot.position}</span>
                      <span>
                        <strong>{slot.label}</strong>
                        <span className="legend-meaning">{slot.meaning}</span>
                        <span className="legend-card">
                          {!card && 'Wybierz kartę'}
                          {card && entry.hidden && 'Odkryj kartę'}
                          {card &&
                            !entry.hidden &&
                            `${card.name}${entry.isReversed ? ' (odwrócona)' : ''}`}
                        </span>
                      </span>
                    </button>
                    {card && !entry.hidden && (
                      <div className="legend-actions">
                        <button
                          type="button"
                          className="text-btn"
                          aria-label={`Obróć kartę ${card.name}`}
                          onClick={() =>
                            changeEntry(slot.position, { ...entry, isReversed: !entry.isReversed })
                          }
                        >
                          Obróć
                        </button>
                        <button
                          type="button"
                          className="text-btn"
                          aria-label={`Usuń kartę ${card.name}`}
                          onClick={() => changeEntry(slot.position, undefined)}
                        >
                          Usuń
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>
        </section>
      </div>

      <SpreadGuideSection spread={spread} />

      {analysis.filledCount > 0 && (
        <SpreadReading
          spread={spread}
          analysis={analysis}
          table={table}
          tab={readingTab}
          onTabChange={setReadingTab}
          onNoteChange={(note) => change({ note })}
          onChatChange={(chat) => change({ chat })}
          onSummaryChange={(summary) => change({ summary })}
          onSave={reading ? undefined : handleSave}
          spreadUrl={spreadUrl}
        />
      )}

      {picker && (
        <SpreadCardPickerModal
          eyebrow={picker.clarifier ? 'Karta wyjaśniająca' : `Pozycja ${picker.slot.position}`}
          title={picker.slot.label}
          question={
            picker.clarifier ? 'Co jeszcze trzeba wiedzieć o tym miejscu?' : picker.slot.question
          }
          usedSlugs={usedSlugs}
          currentSlug={pickerCard?.slug}
          initialReversed={pickerCard?.isReversed ?? false}
          initialSuit={guide.chosen ? 'major' : undefined}
          onSelect={(slug, isReversed) => handlePicked({ slug, isReversed })}
          onDraw={
            guide.chosen
              ? undefined
              : () => {
                  const [card] = drawCards(1, table.deck, usedSlugs, table.withReversed);
                  if (card) handlePicked(card);
                  else setPicker(null);
                }
          }
          onClose={() => setPicker(null)}
        />
      )}
    </main>
  );
}
