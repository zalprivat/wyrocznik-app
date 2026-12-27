import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { KnowledgeSection } from '../data/knowledge';

interface KnowledgeArticleProps {
  section: KnowledgeSection;
  /** Diagram zajmuje miejsce treści, a ona zostaje pod nim do rozwinięcia. */
  diagram?: ReactNode;
  /** Narzędzie stoi nad treścią, która pozostaje widoczna. */
  tool?: ReactNode;
}

/** Od tylu znaków rozdział czeka zwinięty pod wstępem. */
const LONG = 1500;

const isLong = ({ intro, steps, topics, table }: KnowledgeSection) =>
  Boolean(intro) &&
  [
    ...(steps ?? []),
    ...(topics ?? []).flatMap(({ term, text }) => [term, ...text]),
    ...(table?.rows ?? []).flat(),
  ].join(' ').length > LONG;

export function KnowledgeArticle({ section, diagram, tool }: KnowledgeArticleProps) {
  const body = <SectionBody section={section} />;
  return (
    <section className="knowledge-section" aria-labelledby={section.id}>
      <h2 id={section.id} className="serif-title">
        {section.title}
      </h2>
      <div className="stack">
        {section.intro && <p>{section.intro}</p>}
        {tool}
        {diagram}
        {diagram ? (
          <details className="table-settings">
            <summary>Pokaż jako tekst</summary>
            {body}
          </details>
        ) : isLong(section) && !tool ? (
          <details className="table-settings chapter-more">
            <summary>Czytaj rozdział</summary>
            {body}
          </details>
        ) : (
          body
        )}
        {section.link && (
          <Link to={section.link.to} className="text-link">
            {section.link.label}
          </Link>
        )}
      </div>
    </section>
  );
}

function SectionBody({ section }: { section: KnowledgeSection }) {
  return (
    <>
      {section.steps && (
        <ol className="numbered-list">
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {section.table && (
        <table className={section.table.head.length > 3 ? 'flat-table is-wide' : 'flat-table'}>
          <caption className="sr-only">{section.table.caption}</caption>
          <thead>
            <tr>
              {section.table.head.map((cell) => (
                <th key={cell} scope="col" className="meta-label">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.table.rows.map(([first, ...rest]) => (
              <tr key={first}>
                <th scope="row">{first}</th>
                {rest.map((cell, i) => (
                  <td key={i} data-label={section.table!.head[i + 1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {section.topics && (
        <dl className="definitions">
          {section.topics.map((topic) => (
            <div key={topic.term}>
              <dt>{topic.term}</dt>
              <dd>
                {topic.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
