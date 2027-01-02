/* @layer bridge-wasm @kind logic */
import type { GroundCell } from '@rotp/game-data';
import { besideCells } from '../level-slope';
import type { GrowingCell, RimCell } from './grown-over.type';
import { GROWS_OVER, SAME_LEVEL } from './rimmed-land.constants';

const grownOver = (cells: readonly RimCell[], size: number): GroundCell[] => {
  const levels = cells.map(({ level }) => level), waiting: GrowingCell[] = [], areaOf = (cell: number): number | undefined => cells[cell]?.area;
  const open = new Set(cells.filter(({ level }) => typeof level === 'number').map(({ picture }) => picture));
  const isFree = (cell: number): boolean => levels[cell] === 'cliff' && open.has(cells[cell]?.picture ?? 0);
  const isOther = (own: GroundCell | undefined, level: number): boolean => typeof own === 'number' && Math.abs(own - level) > SAME_LEVEL;
  const isByOther = (cell: number, level: number): boolean =>
    [...besideCells(cell, size), cell - size - 1, cell - size + 1, cell + size - 1, cell + size + 1].some((next) => areaOf(next) === areaOf(cell) && isOther(cells[next]?.level, level));
  for (const [cell, { level, area }] of cells.entries()) {
    if (typeof level === 'number') waiting.push(...besideCells(cell, size).filter((next) => areaOf(next) !== area && isFree(next)).map((next) => ({ cell: next, level, steps: 1 })));
  }
  for (const { cell, level, steps } of waiting) {
    if (levels[cell] !== 'cliff' || isByOther(cell, level)) continue;
    levels[cell] = level;
    if (steps < GROWS_OVER) waiting.push(...besideCells(cell, size).filter((next) => areaOf(next) === areaOf(cell) && isFree(next)).map((next) => ({ cell: next, level, steps: steps + 1 })));
  }
  return levels;
};

export { grownOver };
