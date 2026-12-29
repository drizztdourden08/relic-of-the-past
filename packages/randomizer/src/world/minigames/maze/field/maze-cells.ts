/* @layer shared-game @kind logic */
import { CELL_COLUMNS, CELL_ROWS, CELL_STEP, GOAL, LANE_COLUMN, LANE_ROWS, NOOK } from '../maze-place.constants';
import { GROUND } from '../maze-tiles.constants';
import type { TileMap } from '../maze.type';
import { tileAt } from '../tile-at';

const beside = tileAt(GOAL[0] + CELL_STEP, GOAL[1]);
const nook: ReadonlySet<number> = new Set(NOOK.map(([column, row]) => tileAt(column, row)));
const goal = tileAt(...GOAL);

const isHouseSide = (column: number, row: number): boolean => column >= LANE_COLUMN && row >= LANE_ROWS.from;

const mazeCells = (field: TileMap): ReadonlySet<number> => {
  const cells = new Set<number>();
  for (let row: number = CELL_ROWS.from; row <= CELL_ROWS.to; row += CELL_STEP) {
    for (let column: number = CELL_COLUMNS.from; column <= CELL_COLUMNS.to; column += CELL_STEP) {
      const tile = tileAt(column, row);
      const taken = isHouseSide(column, row) || tile === beside || (nook.has(tile) && tile !== goal);
      if (field.get(tile) === GROUND && !taken) cells.add(tile);
    }
  }
  return cells;
};

export { mazeCells };
