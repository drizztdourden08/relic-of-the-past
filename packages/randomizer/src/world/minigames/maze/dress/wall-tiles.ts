/* @layer shared-game @kind logic */
import { columnRowOf } from '../column-row-of';
import { CELL_ROWS, NOOK, WAY_IN, WAY_OUT } from '../maze-place.constants';
import { GROUND } from '../maze-tiles.constants';
import type { MazePlan, TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { fixedWalls } from './fixed-walls';
import { AROUND } from './tile-steps.constants';

const kept: ReadonlySet<number> = new Set([...NOOK, WAY_IN, WAY_OUT].map(([column, row]) => tileAt(column, row)));

const isCorner = (tile: number): boolean => {
  const { column, row } = columnRowOf(tile);
  return column % 2 === 1 && row % 2 === 1;
};

const wallTiles = (field: TileMap, cells: ReadonlySet<number>, plan: MazePlan): ReadonlySet<number> => {
  const walls = new Set(fixedWalls());
  const isFree = (tile: number): boolean => field.get(tile) === GROUND && columnRowOf(tile).row >= CELL_ROWS.from;
  for (const cell of cells) {
    for (const step of AROUND) {
      const tile = cell + step;
      if (isFree(tile) && !plan.open.has(tile) && !kept.has(tile)) walls.add(tile);
    }
  }
  const sides = new Set(walls);
  for (const tile of field.keys()) {
    if (isCorner(tile) && isFree(tile) && AROUND.some((step) => sides.has(tile + step))) walls.add(tile);
  }
  return walls;
};

export { wallTiles };
