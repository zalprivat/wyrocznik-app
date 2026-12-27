import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OldTarotUrl } from '../components/OldTarotUrl';
import { SpreadTable } from '../components/spreads/SpreadTable';
import { TAROT_SPREADS } from '../data/spreads';
import type { TarotSpread } from '../types/spreads';
import { loadReadings } from '../utils/readings';

/** Stół z wybranym rozkładem; lista rozkładów jest w zakładce Tarot. */
export function SpreadsPage() {
  const [searchParams] = useSearchParams();
  const spread = TAROT_SPREADS.find((s) => s.id === searchParams.get('rozklad'));
  return spread ? (
    <Table spread={spread} readingId={searchParams.get('odczyt')} search={searchParams.toString()} />
  ) : (
    <OldTarotUrl />
  );
}

function Table({ spread, readingId, search }: { spread: TarotSpread; readingId: string | null; search: string }) {
  const reading = readingId
    ? loadReadings().find((r) => r.id === readingId && r.spreadId === spread.id)
    : undefined;

  useEffect(() => {
    document.title = `${spread.name} | Tarot | Wyrocznik`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [spread, readingId]);

  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', `/rozklady?${search}`);
    } catch {
      // ignore storage errors
    }
  }, [search]);

  // Klucz tworzy nowy stół dla każdego rozkładu i odczytu, więc karty nigdy się nie mieszają.
  return <SpreadTable key={`${spread.id}/${reading?.id ?? ''}`} spread={spread} reading={reading} />;
}
