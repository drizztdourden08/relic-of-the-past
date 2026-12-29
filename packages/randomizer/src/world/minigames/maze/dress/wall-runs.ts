/* @layer shared-game @kind logic */
import { BOTTOM_FENCE, CELL_ROWS, LANE_FENCE } from '../maze-place.constants';
import { tileAt } from '../tile-at';
import { FIRST_HEDGE_COLUMN } from './hedge.constants';
import { DOWN, UP } from './tile-steps.constants';

const downFrom = (walls: ReadonlySet<number>, top: number): readonly number[] => {
  const run = [top];
  for (let tile = top + DOWN; walls.has(tile); tile += DOWN) run.push(tile);
  return run;
};

const wallRuns = (walls: ReadonlySet<number>): readonly (readonly number[])[] => {
  const runs: (readonly number[])[] = [];
  for (let column = FIRST_HEDGE_COLUMN; column < LANE_FENCE.column; column += 2) {
    for (let row: number = CELL_ROWS.from; row < BOTTOM_FENCE.row; row += 1) {
      const tile = tileAt(column, row);
      if (walls.has(tile) && !walls.has(tile + UP)) runs.push(downFrom(walls, tile));
    }
  }
  return runs;
};

export { wallRuns };
