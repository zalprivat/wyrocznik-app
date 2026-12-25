import { Link } from 'react-router-dom';
import type { KnowledgePart } from '../../data/knowledge';

/** Spis rozdziałów na początku działu, podzielony na grupy. */
export function ChapterList({ part, base }: { part: KnowledgePart; base: string }) {
  const { sections, groups = [{ title: '', ids: sections.map(({ id }) => id) }] } = part;
  return (
    <nav className="container chapter-list" aria-label="Rozdziały w tym dziale">
      {groups.map((group) => (
        <div key={group.title}>
          {group.title && <h2>{group.title}</h2>}
          <ul>
            {group.ids.map((id) => (
              <li key={id}>
                <Link to={`${base}&rozdzial=${id}`} replace className="text-link">
                  {sections.find((section) => section.id === id)!.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
