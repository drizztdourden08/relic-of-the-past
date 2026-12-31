/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { isCliffAttribute } from '../area-tiles';
import { CAVE_NOTCH } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const { width, height } = CAVE_NOTCH;

const caveNotches = (levels: readonly LevelCell[], cols: number): number[][] => {
  const isRow = (from: number, isIn: (cell: LevelCell | undefined) => boolean): boolean => isIn(levels[from]) && isIn(levels[from + width - 1]);
  const isRock = (cell: LevelCell | undefined): boolean => cell === 'cliff', isGround = (cell: LevelCell | undefined): boolean => typeof cell === 'number';
  const isGap = (from: number): boolean => isRock(levels[from - 1]) && isRock(levels[from + width]) && isRow(from, isGround);
  const rowsFrom = (from: number): number[] => Array.from({ length: height }, (_, row) => from + row * cols);
  const isNotch = (from: number): boolean => isRow(from - cols, isRock) && rowsFrom(from).every(isGap) && !isGap(from + height * cols);
  const inside = [...levels.keys()].filter((from) => from >= cols && from % cols > 0 && (from % cols) + width < cols);
  return inside.filter(isNotch).map(rowsFrom);
};

const narrowNotches = (levels: readonly LevelCell[], cols: number): number[] => {
  const areAll = (cells: readonly number[], isIn: (cell: LevelCell | undefined) => boolean): boolean => cells.every((cell) => isIn(levels[cell]));
  const isRock = (cell: LevelCell | undefined): boolean => cell === 'cliff', isGround = (cell: LevelCell | undefined): boolean => typeof cell === 'number';
  return [...levels.keys()].filter((cell) => cell % cols > 1 && cell % cols < cols - 2
    && areAll([cell - 1, cell + 1, cell - cols], isRock) && areAll([cell, ...[-2, -1, 0, 1, 2].map((aside) => cell + cols + aside)], isGround));
};

const closeNotches = ({ cols, attributes }: AreaPixels, levels: readonly LevelCell[]): LevelCell[] => {
  const out = [...levels], isRockNow = (cell: number): boolean => isCliffAttribute(attributes[cell] ?? 0);
  for (const row of caveNotches(levels, cols).flat()) if (isRockNow(row) && isRockNow(row + width - 1)) out.fill('cliff', row, row + width);
  for (const cell of narrowNotches(levels, cols)) out[cell] = 'cliff';
  return out;
};

export { closeNotches };
