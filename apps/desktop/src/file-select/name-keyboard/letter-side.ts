/* @layer renderer-hud @kind logic */
import { keyRow } from './key-row';
import { DIGITS, KEYBOARD_WIDTH, LETTER_ROWS, PLAIN_LETTERS, QWERTY } from './name-keyboard.constants';
import type { LetterWords, NameKey } from './name-keyboard.type';

const isCapital = (letter: string): boolean => letter !== letter.toLowerCase();

const accentsOf = (words: LetterWords, isUpper: boolean): string[] => [...words.keys()].filter((letter) => (
  letter.toLowerCase() !== letter.toUpperCase() && !PLAIN_LETTERS.has(letter.toLowerCase())
  && (isCapital(letter) === isUpper || !words.has(isUpper ? letter.toUpperCase() : letter.toLowerCase()))
));

const letterSide = (words: LetterWords, isUpper: boolean, language: string | null): NameKey[] => {
  const held = (letters: string): string[] => [...letters].map((l) => (isUpper ? l.toUpperCase() : l)).filter((l) => words.has(l));
  const accents = accentsOf(words, isUpper);
  const rows = [...(accents.length > 0 ? [accents] : []), ...(LETTER_ROWS[language ?? ''] ?? QWERTY).map(held)];
  return [held(DIGITS), ...rows].flatMap((row, y) => keyRow(row, y, Math.min(1, KEYBOARD_WIDTH / Math.max(1, row.length))));
};

export { letterSide };
