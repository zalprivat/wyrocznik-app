import type { BirthMemory } from './birthMemory';
import { isValidBirthDate, type BirthDate } from './numerology';

/** Sama data z pól formularza; numerologia nie potrzebuje godziny ani miejsca. */
export function parseBirthDate(fields: Pick<BirthMemory, 'day' | 'month' | 'year'>): BirthDate | null {
  const date = { day: Number(fields.day), month: Number(fields.month), year: Number(fields.year) };
  return isValidBirthDate(date) ? date : null;
}
