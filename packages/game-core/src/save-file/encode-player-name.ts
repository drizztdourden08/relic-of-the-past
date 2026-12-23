/* @layer bridge-wasm @kind logic */
import { glyphToChar, kLanguages } from '@rotp/asset-extraction';
import {
  DIGIT_COUNT, DIGIT_TILE_SHIFT, FIRST_DIGIT_TILE, KANA_NAME_BIT, KANA_NAME_GLYPHS, NAME_BLANK_CHAR, NAME_BLANK_WORD,
  NAME_LENGTH, SPECIAL_TILE_CODES, US_NAME_CHARS,
} from './offline-player-name.constants';
import type { WordOf } from './player-name.type';

const wordOfTile = (tile: number): number => ((tile & 0xf0) << 1) | (tile & 0xf);

const tileOfCode = (code: number): number => {
  const firstDigitCode = FIRST_DIGIT_TILE - DIGIT_TILE_SHIFT;
  if (code >= firstDigitCode && code < firstDigitCode + DIGIT_COUNT) return code + DIGIT_TILE_SHIFT;
  for (const [tile, special] of SPECIAL_TILE_CODES) {
    if (special === code) return tile;
  }
  return code;
};

const usWordOf: WordOf = (char) => {
  if (char === NAME_BLANK_CHAR) return NAME_BLANK_WORD;
  if (!US_NAME_CHARS.includes(char)) return null;
  const code = kLanguages.us?.alphabet.indexOf(char) ?? -1;
  return code < 0 ? null : wordOfTile(tileOfCode(code));
};

const kanaWordOf: WordOf = (char) => {
  if (char === NAME_BLANK_CHAR) return NAME_BLANK_WORD;
  for (let glyph = 0; glyph < KANA_NAME_GLYPHS; glyph += 1) {
    if (glyphToChar(glyph) === char) return wordOfTile(glyph) | KANA_NAME_BIT;
  }
  return null;
};

const wordsWith = (chars: readonly string[], wordOf: WordOf): number[] | null => {
  const words: number[] = [];
  for (const char of chars) {
    const word = wordOf(char);
    if (word === null) return null;
    words.push(word);
  }
  return words;
};

const encodePlayerName = (name: string): number[] | null => {
  const chars = [...name.trimEnd()];
  if (chars.length === 0 || chars.length > NAME_LENGTH) return null;
  const words = wordsWith(chars, usWordOf) ?? wordsWith(chars, kanaWordOf);
  if (words === null) return null;
  while (words.length < NAME_LENGTH) words.push(NAME_BLANK_WORD);
  return words;
};

export { encodePlayerName };
