import { openSettings, type SettingsSection } from '../utils/settings';

/** Zastępuje formularz, gdy dane są już zapisane. */
export function UpdateDataButton({ section = 'birth' }: { section?: SettingsSection }) {
  return (
    <button type="button" className="btn update-data" onClick={() => openSettings([], section)}>
      Zaktualizuj dane w ustawieniach
    </button>
  );
}
