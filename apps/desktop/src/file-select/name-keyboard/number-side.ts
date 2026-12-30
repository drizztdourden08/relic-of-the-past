/* @layer renderer-hud @kind logic */
import { keyRow } from './key-row';
import { KEYBOARD_WIDTH, PAD_KEY, PAD_ROWS, SIGNS_AT, SIGN_COLUMNS } from './name-keyboard.constants';
import type { LetterWords, NameKey } from './name-keyboard.type';

const isSign = (letter: string): boolean => letter.toLowerCase() === letter.toUpperCase() && !/[0-9]/.test(letter);

const numberSide = (words: LetterWords): NameKey[] => {
  const held = (letters: string): string[] => [...letters].filter((letter) => words.has(letter));
  const signs = [...words.keys()].filter(isSign);
  const signKey = (KEYBOARD_WIDTH - SIGNS_AT) / SIGN_COLUMNS;
  return [
    ...PAD_ROWS.flatMap((row, y) => keyRow(held(row), y, PAD_KEY, 0)),
    ...keyRow(held('0'), PAD_ROWS.length, PAD_KEY, PAD_KEY),
    ...signs.flatMap((sign, i) => keyRow([sign], Math.floor(i / SIGN_COLUMNS), signKey, SIGNS_AT + (i % SIGN_COLUMNS) * signKey)),
  ];
};

export { numberSide };
