/* @layer shared-game @kind logic */
import { ACCENTS, PLAIN_LETTERS } from './closest-letters.constants';
import type { GlyphReader } from './glyph-reader.type';
import { strangeLetters } from './strange-letters';

const closestTo = (letter: string, reader: GlyphReader): string => {
  const plain = PLAIN_LETTERS[letter] ?? letter.normalize('NFKD').replace(ACCENTS, '');
  const found = [plain, plain.toUpperCase()].find((text) => text.length > 0 && strangeLetters(text, reader).length === 0);
  return found ?? letter;
};

const closestLetters = (text: string, reader: GlyphReader): string => {
  const whole = text.normalize('NFC');
  let written = '';
  let at = 0;
  while (at < whole.length) {
    const length = reader(whole, at);
    written += length === 0 ? closestTo(whole.charAt(at), reader) : whole.slice(at, at + length);
    at += Math.max(length, 1);
  }
  return written;
};

export { closestLetters };
