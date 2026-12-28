/* @layer shared-game @kind logic */
import { SPACE_TILE, TILE_MASK, WORDS_PER_ENTRY } from '../pack-set/names-from-screens.constants';
import { artTileOf } from './menu-art';
import { menuLetterTile } from './menu-letter-tile';
import { ROW_WORDS } from './pause-entry-words.constants';
import type { MenuLines } from './pause-entry-words.type';

const isSpace = (word: number): boolean => (word & TILE_MASK) === SPACE_TILE;

const leftEdge = (current: Uint16Array): number => {
  let edge = ROW_WORDS;
  current.forEach((word, at) => {
    if (!isSpace(word)) edge = Math.min(edge, at % ROW_WORDS);
  });
  return edge === ROW_WORDS ? 0 : edge;
};

const pauseEntryWords = (current: Uint16Array, { lines, marks, language }: MenuLines): Uint16Array => {
  const ink = current.find((word) => !isSpace(word)) ?? 0;
  const attributes = ink & ~TILE_MASK;
  const space = current.find(isSpace) ?? (attributes | SPACE_TILE);
  const widest = Math.max(...lines.map((line) => line.length));
  const column = leftEdge(current) + widest <= ROW_WORDS ? leftEdge(current) : 0;
  const firstRow = lines.length === 1 ? 1 : 0;

  const words = new Uint16Array(WORDS_PER_ENTRY).fill(space);
  lines.forEach((line, row) => {
    [...line].forEach((glyph, at) => {
      if (glyph !== ' ') words[(firstRow + row) * ROW_WORDS + column + at] = attributes | menuLetterTile(glyph, language);
    });
  });
  if (firstRow === 1) {
    for (const [at, mark] of marks) {
      const tile = artTileOf(mark);
      if (tile !== null) words[column + at] = attributes | tile;
    }
  }
  return words;
};

export { pauseEntryWords };
