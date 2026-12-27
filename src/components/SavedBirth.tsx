import type { BirthStore } from '../utils/birthMemory';

/** Zapisuje dane z formularza; po zapisie formularz znika, a zostaje sam wynik. */
export function SavedBirth({ store, canSave }: { store: BirthStore; canSave: boolean }) {
  const current = store.useCurrent();
  const isUnsaved = store.useUnsaved();
  if (!canSave) return null;
  return (
    <div className="saved-birth">
      <button type="button" className="btn is-primary" onClick={() => store.save(current)}>
        Zapisz i pokaż wyniki
      </button>
      {isUnsaved && (
        <p className="note" role="alert">
          Pamięć przeglądarki jest pełna lub wyłączona. Dane zostaną tylko do zamknięcia strony.
        </p>
      )}
    </div>
  );
}
