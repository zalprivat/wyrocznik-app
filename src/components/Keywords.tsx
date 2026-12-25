/** Wiersz słów kluczowych rozdzielonych czteroramienną mikrogwiazdką z talii. */
export function Keywords({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="keywords" aria-label={label}>
      {items.map((item, idx) => (
        <li key={item}>
          {item}
          {idx < items.length - 1 && (
            <svg width="6" height="6" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <path
                d="M4 0L5.1 2.9L8 4L5.1 5.1L4 8L2.9 5.1L0 4L2.9 2.9L4 0Z"
                fill="var(--accent-glyph)"
              />
            </svg>
          )}
        </li>
      ))}
    </ul>
  );
}
