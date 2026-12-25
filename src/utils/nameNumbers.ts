/** Liczby imienia według tabeli pitagorejskiej; polskie znaki liczą się jak litery bez ogonków. */

const VOWELS = 'aeiouy';

export const LETTER_ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((value) => ({
  value,
  letters: [0, 9, 18].flatMap((shift) => {
    const code = shift + value - 1;
    return code < 26 ? [String.fromCharCode(65 + code)] : [];
  }),
}));

const letterValue = (letter: string) => ((letter.charCodeAt(0) - 97) % 9) + 1;

export function lettersOf(name: string): string[] {
  return [
    ...name
      .toLowerCase()
      .replace(/ł/g, 'l')
      .normalize('NFD')
      .replace(/[^a-z]/g, ''),
  ];
}

export function getNameSums(name: string): { all: number; vowels: number; consonants: number } {
  const letters = lettersOf(name);
  const sum = (items: string[]) => items.reduce((total, letter) => total + letterValue(letter), 0);
  const vowels = letters.filter((letter) => VOWELS.includes(letter));
  return { all: sum(letters), vowels: sum(vowels), consonants: sum(letters) - sum(vowels) };
}
