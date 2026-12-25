import { ALL_CARDS } from '../../data';
import { getTreeId, SEFIROT, TREE_PATHS, type TreePath } from '../../data/treeOfLife';
import { useUrlChoice } from '../../hooks/useUrlChoice';
import { cardNumeral } from '../../utils/cardLabels';
import { getArcanumByNumber } from '../../utils/numerology';
import { DiagramCards } from './DiagramCards';
import { DiagramPanel } from './DiagramPanel';
import { useDiagramMarks } from './useDiagramMarks';

const TREE_IDS = [...SEFIROT, ...TREE_PATHS].map((item) => item.id);
/** Na przecięciach ścieżek podpis schodzi ze środka linii. */
const LABEL_AT: Record<number, number> = { 2: 0.52, 3: 0.3, 8: 0.3, 14: 0.34, 16: 0.3 };

const pathCard = (path: TreePath) => getArcanumByNumber(path.arcanum);

function PathShape({ path }: { path: TreePath }) {
  const { from, to, arcanum } = path;
  const t = LABEL_AT[arcanum] ?? 0.5;
  const ends = { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
  return (
    <>
      <line {...ends} className="mark-target" />
      <line {...ends} className="tree-path" />
      <text x={from.x + (to.x - from.x) * t} y={from.y + (to.y - from.y) * t} className="tree-numeral">
        {cardNumeral(pathCard(path))}
      </text>
    </>
  );
}

function SefiraShape({ sefira }: { sefira: (typeof SEFIROT)[number] }) {
  return (
    <>
      <circle cx={sefira.x} cy={sefira.y} r={36} className="tree-node" />
      <text x={sefira.x} y={sefira.y - 8} className="tree-count">
        {sefira.number}
      </text>
      <text x={sefira.x} y={sefira.y + 9} className="tree-name">
        {sefira.name}
      </text>
    </>
  );
}

/** Całe drzewo z omówieniem wybranej ścieżki lub sefiry. */
export function TreeOfLife() {
  const [requested, choose] = useUrlChoice('miejsce');
  const value = requested && TREE_IDS.includes(requested) ? requested : 'sefira-6';
  const { group, mark } = useDiagramMarks(TREE_IDS, value, choose);
  const back = {
    from: `/wiedza?dzial=drzewo&miejsce=${value}`,
    fromLabel: 'Wróć do Drzewa Życia',
  };
  const path = TREE_PATHS.find((item) => item.id === value);
  const sefira = SEFIROT.find((item) => item.id === value);

  return (
    <section className="container diagram" aria-label="Drzewo Życia">
      <svg
        {...group}
        viewBox="20 0 320 600"
        className="diagram-figure tree"
        aria-label="Drzewo Życia: dziesięć sefir i dwadzieścia dwie ścieżki"
      >
        {TREE_PATHS.map((item) => (
          <g
            key={item.id}
            {...mark(item.id, `Ścieżka ${item.number}, ${pathCard(item).name}, ${item.from.name} i ${item.to.name}`)}
            {...(sefira && (item.from === sefira || item.to === sefira) && { className: 'mark is-related' })}
          >
            <PathShape path={item} />
          </g>
        ))}
        {SEFIROT.map((item) => (
          <g
            key={item.id}
            {...mark(item.id, `Sefira ${item.number}, ${item.name}, ${item.meaning}`)}
            {...(path && (path.from === item || path.to === item) && { className: 'mark is-related' })}
          >
            <SefiraShape sefira={item} />
          </g>
        ))}
      </svg>

      <DiagramPanel choice={value}>
        {path && (
          <>
            <p className="note">
              Ścieżka {path.number}, {path.from.name} i {path.to.name}
            </p>
            <h2 className="section-title">{pathCard(path).name}</h2>
            <p className="note">{pathCard(path).esotericCorrespondences.kabbalah.hebrewLetterOrWorld}</p>
            <p>{pathCard(path).esotericCorrespondences.kabbalah.explanation}</p>
            <p>
              Łączy dwie jakości: {path.from.name} to{' '}
              {path.from.meaning.toLowerCase()}, a {path.to.name} to {path.to.meaning.toLowerCase()}.
            </p>
            <DiagramCards cards={[pathCard(path)]} {...back} />
          </>
        )}
        {sefira && (
          <>
            <p className="note">Sefira {sefira.number}</p>
            <h2 className="section-title">
              {sefira.name}, {sefira.meaning.toLowerCase()}
            </h2>
            <p>{sefira.text}</p>
            <DiagramCards
              cards={ALL_CARDS.filter(
                (card) => card.arcana === 'minor' && getTreeId(card) === sefira.id
              )}
              {...back}
            />
            <h3>Ścieżki, które się tu spotykają</h3>
            <ul className="diagram-list">
              {TREE_PATHS.filter((item) => item.from === sefira || item.to === sefira).map((item) => (
                <li key={item.id}>
                  <button type="button" className="text-link" onClick={() => choose(item.id)}>
                    {pathCard(item).name}
                  </button>
                  <span className="note">
                    do {(item.from === sefira ? item.to : item.from).name}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="note">
          Przypisania według Złotego Brzasku, te same co w zakładce Korespondencje na stronach kart.
        </p>
      </DiagramPanel>
    </section>
  );
}

/** Mały, nieruchomy rysunek z zaznaczonym miejscem jednej karty. */
export function TreePlace({ treeId, label }: { treeId: string; label: string }) {
  const path = TREE_PATHS.find((item) => item.id === treeId);
  return (
    <svg viewBox="20 0 320 600" className="tree is-small" role="img" aria-label={label}>
      {TREE_PATHS.map(({ id, from, to }) => (
        <line
          key={id}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          className={id === treeId ? 'tree-path is-lit' : 'tree-path'}
        />
      ))}
      {SEFIROT.map((item) => (
        <circle
          key={item.id}
          cx={item.x}
          cy={item.y}
          r={26}
          className={
            item.id === treeId
              ? 'tree-node is-lit'
              : path && (path.from === item || path.to === item)
                ? 'tree-node is-end'
                : 'tree-node'
          }
        />
      ))}
    </svg>
  );
}
