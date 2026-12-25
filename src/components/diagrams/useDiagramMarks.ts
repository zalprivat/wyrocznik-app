import { useRef, type KeyboardEvent } from 'react';

/**
 * Elementy rysunku jako grupa opcji: jeden przystanek dla klawisza Tab,
 * a dalej strzałki, tak jak w zakładkach.
 */
export function useDiagramMarks(ids: string[], value: string, onChange: (id: string) => void) {
  const groupRef = useRef<SVGSVGElement>(null);

  function onKeyDown(e: KeyboardEvent) {
    const current = Math.max(ids.indexOf(value), 0);
    let next: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % ids.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current - 1 + ids.length) % ids.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = ids.length - 1;
    else return;
    e.preventDefault();
    onChange(ids[next]);
    groupRef.current?.querySelector<SVGElement>(`[data-mark="${ids[next]}"]`)?.focus();
  }

  return {
    group: { ref: groupRef, role: 'radiogroup', onKeyDown },
    mark: (id: string, label: string) => ({
      'data-mark': id,
      role: 'radio',
      'aria-checked': id === value,
      'aria-label': label,
      tabIndex: id === value ? 0 : -1,
      className: id === value ? 'mark is-selected' : 'mark',
      onClick: () => onChange(id),
    }),
  };
}
