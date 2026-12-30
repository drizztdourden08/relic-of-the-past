/* @layer shared-game @kind logic */
import { BLANK_TILE, BOTTOM_HALF, PARENTHESIS_TILES, SECOND_BANK, TILE_MASK } from './japanese-layout.constants';
import type { Label } from './japanese-layout.type';
import { textRowsOf } from './text-rows-of';

const BLANKS: ReadonlySet<number> = new Set([
  BLANK_TILE, BLANK_TILE + BOTTOM_HALF, SECOND_BANK + BLANK_TILE, SECOND_BANK + BLANK_TILE + BOTTOM_HALF,
]);

const isBlank = (word: number | undefined): boolean => word === undefined || BLANKS.has(word & TILE_MASK);

const labelAt = (bytes: Uint8Array, row: number): Label => {
  const rowOf = textRowsOf(bytes);
  const [top, bottom] = [rowOf(row), rowOf(row + 1)];
  const isEmpty = (i: number): boolean => (isBlank(top[i]) && isBlank(bottom[i])) || PARENTHESIS_TILES.has((top[i] ?? 0) & TILE_MASK);
  const used = top.map((_, i) => i).filter((i) => !isEmpty(i));
  const from = used[0] ?? 0;
  const columns = top.map((_, i) => i).slice(from, (used.at(-1) ?? -1) + 1)
    .filter((i) => !isEmpty(i) || !isEmpty(i - 1));
  return { top: columns.map((i) => top[i] ?? BLANK_TILE), bottom: columns.map((i) => bottom[i] ?? BLANK_TILE) };
};

export { isBlank, labelAt };
