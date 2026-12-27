/** Części zakładki Tarot. */
export type TarotTab = 'przeglad' | 'rozklady' | 'karty' | 'symbole' | 'dziennik';

/** Adres części zakładki Tarot, w razie potrzeby z wybranym filtrem. */
export function tarotUrl(tab: TarotTab, filter: Record<string, string> = {}): string {
  if (tab === 'przeglad') return '/tarot';
  return `/tarot?${new URLSearchParams({ dzial: tab, ...filter })}`;
}

/** Ścieżka, która odróżnia też części zakładki Tarot, na przykład `/tarot/karty`. */
export function placeOf(pathname: string, search: string): string {
  const tab = pathname === '/tarot' && new URLSearchParams(search).get('dzial');
  return tab ? `/tarot/${tab}` : pathname;
}
