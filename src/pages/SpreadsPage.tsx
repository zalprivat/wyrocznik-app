import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SpreadCatalog } from '../components/spreads/SpreadCatalog';
import { SpreadTable } from '../components/spreads/SpreadTable';
import { TAROT_SPREADS } from '../data/spreads';
import { loadReadings } from '../utils/readings';

export function SpreadsPage() {
  const [searchParams] = useSearchParams();
  const activeSpread = TAROT_SPREADS.find((s) => s.id === searchParams.get('rozklad'));
  const readingId = searchParams.get('odczyt');
  const reading =
    activeSpread && readingId
      ? loadReadings().find((r) => r.id === readingId && r.spreadId === activeSpread.id)
      : undefined;
  const search = searchParams.toString();

  useEffect(() => {
    document.title = activeSpread
      ? `${activeSpread.name} — Rozkłady kart | Wyrocznik`
      : 'Rozkłady kart | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeSpread, readingId]);

  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', `/rozklady${search ? `?${search}` : ''}`);
    } catch {
      // ignore storage errors
    }
  }, [search]);

  // Klucz tworzy nowy stół dla każdego rozkładu i odczytu, więc karty nigdy się nie mieszają.
  return activeSpread ? (
    <SpreadTable
      key={`${activeSpread.id}/${reading?.id ?? ''}`}
      spread={activeSpread}
      reading={reading}
    />
  ) : (
    <SpreadCatalog />
  );
}
