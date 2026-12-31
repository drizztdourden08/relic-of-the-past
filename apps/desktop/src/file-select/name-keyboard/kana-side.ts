/* @layer renderer-hud @kind logic */
import { KANA_COLUMNS, KANA_WIDTH, LATIN_ROWS } from './kana-keyboard.constants';
import { keyRow } from './key-row';
import type { KeyboardState, LetterWords, NameKey } from './name-keyboard.type';
import { toKatakana } from './to-katakana';

const kanaSide = (words: LetterWords, { side, shift }: KeyboardState): NameKey[] => {
  if (side === 'numbers') {
    return LATIN_ROWS.flatMap((row, y) => {
      const held = [...row].filter((letter) => words.has(letter));
      return keyRow(held, y, 1, (KANA_WIDTH - held.length) / 2);
    });
  }
  return KANA_COLUMNS.flatMap((letters, x) => [...letters].flatMap((sign, y) => {
    const letter = shift === 'held' ? toKatakana(sign) : sign;
    return words.has(letter) ? keyRow([letter], y, 1, x).map((key) => ({ ...key, id: `key-${sign}` })) : [];
  }));
};

export { kanaSide };
