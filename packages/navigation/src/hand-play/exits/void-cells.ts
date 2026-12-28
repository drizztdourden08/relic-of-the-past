/* @layer bridge-wasm @kind logic */
import type { WalkField, WalkFloor } from '@rotp/game-core';
import { GRID, NEIGHBOUR_STEPS } from '../hand-play.constants';
import { SHUT_CELLS, VOID_CORNERS } from './exits.constants';

const voidCells = ({ cellAt }: WalkField, floor: WalkFloor): ReadonlySet<number> => {
  const seen = new Set<number>();
  const queue: { row: number; col: number }[] = [...VOID_CORNERS];
  for (const { row, col } of queue) {
    const key = row * GRID + col;
    if (row < 0 || col < 0 || row >= GRID || col >= GRID || seen.has(key) || SHUT_CELLS.includes(cellAt(floor, row, col))) continue;
    seen.add(key);
    queue.push(...NEIGHBOUR_STEPS.map(([down, right]) => ({ row: row + down, col: col + right })));
  }
  return seen;
};

export { voidCells };
