import {
  isSameBirth,
  restoreBirth,
  saveBirth,
  useBirth,
  useSavedBirth,
} from '../utils/birthMemory';
import { openSettings } from '../utils/settings';

/** Łączy kalkulator z danymi zapisanymi w ustawieniach. */
export function SavedBirth({ canSave }: { canSave: boolean }) {
  const current = useBirth();
  const saved = useSavedBirth();
  if (saved && isSameBirth(saved, current)) {
    return (
      <p className="note saved-birth">
        To dane zapisane w ustawieniach.{' '}
        <button type="button" className="text-link" onClick={() => openSettings([], 'birth')}>
          Zmień zapisane dane
        </button>
      </p>
    );
  }
  if (!canSave && !saved) return null;
  return (
    <div className="ai-status saved-birth">
      {canSave && (
        <button type="button" className="btn" onClick={() => saveBirth(current)}>
          {saved ? 'Zastąp zapisane dane' : 'Zapisz na stałe'}
        </button>
      )}
      {saved && (
        <button type="button" className="text-btn" onClick={restoreBirth}>
          Wróć do zapisanych
        </button>
      )}
    </div>
  );
}
