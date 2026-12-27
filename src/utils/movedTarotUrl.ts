import { tarotUrl } from './tarotUrl';

const JOURNAL = ['notatki', 'ostatnie'];

/** Nowy adres dawnej listy kart (`/spis`), rozkładów (`/rozklady`) albo symboli (`/symbole`). */
export function movedTarotUrl(pathname: string, search: string): string {
  const old = new URLSearchParams(search);

  if (pathname === '/spis') {
    const group = old.get('grupa');
    if (group && JOURNAL.includes(group)) return tarotUrl('dziennik', { widok: group });
    return tarotUrl('karty', group && group !== 'all' ? { grupa: group } : {});
  }

  if (pathname === '/rozklady') {
    const kind = old.get('dzial');
    if (kind === 'zapisane') return tarotUrl('dziennik');
    return tarotUrl('rozklady', kind && kind !== 'Wszystkie' ? { rodzaj: kind } : {});
  }

  if (old.get('kategoria') === 'wszystkie') old.delete('kategoria');
  return tarotUrl('symbole', Object.fromEntries(old));
}
