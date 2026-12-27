import { useMemo } from 'react';
import { calculateHoroscope } from '../../utils/birthHoroscope';
import { parseBirthDate } from '../../utils/birthDate';
import type { BirthStore } from '../../utils/birthMemory';
import { BirthForm } from '../BirthForm';
import { SavedBirth } from '../SavedBirth';

/** Formularz widoczny tylko do chwili zapisania danych. */
export function BirthEntry({ store, title, prefix = '' }: { store: BirthStore; title: string; prefix?: string }) {
  const form = store.useCurrent();
  const { error, result } = useMemo(() => calculateHoroscope(form), [form]);
  return (
    <div className="birth-entry">
      <h2 id={`${prefix}entry-title`} className="section-title">
        {title}
      </h2>
      <BirthForm
        prefix={prefix}
        values={form}
        invalid={Boolean(error)}
        describedBy={`${prefix}entry-note`}
        onChange={store.remember}
      />
      <p className="note" id={`${prefix}entry-note`} role="status">
        {error ??
          'Obliczenia odbywają się na tym urządzeniu. Małą miejscowość zastąp najbliższym miastem, różnica jest niewielka.'}
      </p>
      <SavedBirth store={store} canSave={!error && (result !== null || parseBirthDate(form) !== null)} />
    </div>
  );
}
