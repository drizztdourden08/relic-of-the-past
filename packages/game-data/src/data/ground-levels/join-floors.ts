/* @layer shared-game-data @kind logic */
import { cellsBeside } from './cells-beside';
import { floorAround } from './floor-around';
import { CLIFF_STEP } from './ground-levels.constants';
import type { GroundCell } from './ground-levels.type';

const joinFloors = (cells: GroundCell[], open: readonly number[], size: number): void => {
  for (const cell of open) {
    for (const next of cellsBeside(cell, size)) {
      const own = cells[cell], other = cells[next];
      if (typeof own !== 'number' || typeof other !== 'number' || own === other) continue;
      if (Math.abs(own - other) >= CLIFF_STEP) {
        cells[cell] = null;
        break;
      }
      const mine = floorAround(cells, cell, size), theirs = floorAround(cells, next, size), [smaller, level] = mine.size < theirs.size ? [mine, other] : [theirs, own];
      for (const one of smaller) cells[one] = level;
    }
  }
};

export { joinFloors };
