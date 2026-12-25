export const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

/** „a, b i c”. */
export const listPl = (items: string[]): string =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} i ${items.at(-1)}` : (items[0] ?? '');
