/* @layer shared-game-data @kind logic */
import { cellsBeside } from './cells-beside';
import type { GroundCell } from './ground-levels.type';

const floorAround = (cells: readonly GroundCell[], from: number, size: number): ReadonlySet<number> => {
  const floor = new Set([from]), level = cells[from];
  for (const cell of floor) for (const next of cellsBeside(cell, size)) if (cells[next] === level) floor.add(next);
  return floor;
};

export { floorAround };
