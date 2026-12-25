// Małe pliki SVG trafiają wprost do pakietu, więc ikony działają też w wersji jednoplikowej i offline.
const ICONS = import.meta.glob<string>('../assets/symbols/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Ikona hasła ze słownika symboli; opis podaje tekst obok. */
export function SymbolThumb({ symbolId }: { symbolId: string }) {
  const src = ICONS[`../assets/symbols/${symbolId}.svg`];
  if (!src) return null;
  return <img src={src} alt="" width={72} height={72} decoding="async" className="symbol-thumb" />;
}
