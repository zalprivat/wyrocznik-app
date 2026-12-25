/**
 * Dane urodzenia wpisane w kalkulatorach. Przetrwają przejście między stronami, ale nie
 * zamknięcie aplikacji; celowo nie trafiają do pamięci przeglądarki.
 */
export const birthMemory = {
  day: '',
  month: '',
  year: '',
  hour: '',
  minute: '',
  unknownTime: false,
  city: 'Warszawa',
  latitude: '',
  longitude: '',
  timeZone: 'Europe/Warsaw',
  houseSystem: 'placidus' as 'placidus' | 'znaki',
};

export type BirthMemory = typeof birthMemory;

export function rememberBirth(changes: Partial<BirthMemory>) {
  Object.assign(birthMemory, changes);
}
