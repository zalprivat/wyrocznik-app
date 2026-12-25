import { isSameBirth, otherBirth, type BirthStore } from '../utils/birthMemory';
import { openSettings } from '../utils/settings';

/** Łączy kalkulator z danymi zapisanymi w ustawieniach. */
export function SavedBirth({ store, canSave }: { store: BirthStore; canSave: boolean }) {
  const current = store.useCurrent();
  const saved = store.useSaved();
  if (saved && isSameBirth(saved, current)) {
    return (
      <p className="note saved-birth">
        To dane zapisane w ustawieniach.{' '}
        <button type="button" className="text-link" onClick={() => openSettings([], store === otherBirth ? 'other' : 'birth')}>
          Zmień zapisane dane
        </button>
      </p>
    );
  }
  if (!canSave && !saved) return null;
  return (
    <div className="ai-status saved-birth">
      {canSave && (
        <button type="button" className="btn" onClick={() => store.save(current)}>
          {saved ? 'Zastąp zapisane dane' : 'Zapisz na stałe'}
        </button>
      )}
      {saved && (
        <button type="button" className="text-btn" onClick={store.restore}>
          Wróć do zapisanych
        </button>
      )}
    </div>
  );
}
