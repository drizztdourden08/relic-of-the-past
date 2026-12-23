/* @layer shared-game @kind logic */
import {
  HYPHEN_TILE, LETTER_FIRST_TILE, SPACE_TILE, TILE_MASK, WORDS_PER_ENTRY,
} from '../pack-set/names-from-screens.constants';
import { FIRST_LETTER, ROW_WORDS } from './pause-entry-words.constants';

const tileOf = (glyph: string): number => {
  if (glyph === ' ') return SPACE_TILE;
  return glyph === '-' ? HYPHEN_TILE : LETTER_FIRST_TILE + (glyph.charCodeAt(0) - FIRST_LETTER);
};

const isSpace = (word: number): boolean => (word & TILE_MASK) === SPACE_TILE;

const rowIsBlank = (current: Uint16Array, row: number): boolean =>
  current.subarray(row * ROW_WORDS, (row + 1) * ROW_WORDS).every(isSpace);

const leftEdge = (current: Uint16Array): number => {
  let edge = ROW_WORDS;
  current.forEach((word, at) => {
    if (!isSpace(word)) edge = Math.min(edge, at % ROW_WORDS);
  });
  return edge === ROW_WORDS ? 0 : edge;
};

const pauseEntryWords = (current: Uint16Array, lines: string[]): Uint16Array => {
  const ink = current.find((word) => !isSpace(word)) ?? 0;
  const attributes = ink & ~TILE_MASK;
  const space = current.find(isSpace) ?? (attributes | SPACE_TILE);
  const widest = Math.max(...lines.map((line) => line.length));
  const column = leftEdge(current) + widest <= ROW_WORDS ? leftEdge(current) : 0;
  const firstRow = lines.length === 1 && rowIsBlank(current, 0) && !rowIsBlank(current, 1) ? 1 : 0;

  const words = new Uint16Array(WORDS_PER_ENTRY).fill(space);
  lines.forEach((line, row) => {
    [...line].forEach((glyph, at) => {
      words[(firstRow + row) * ROW_WORDS + column + at] = glyph === ' ' ? space : (attributes | tileOf(glyph));
    });
  });
  return words;
};

export { pauseEntryWords };
