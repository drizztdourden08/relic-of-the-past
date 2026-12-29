/* @layer shared-game @kind logic */
import { itemAt } from '../../../../checked-access';
import type { Rng } from '../../../../rng';
import { columnRowOf } from '../column-row-of';
import { CELL_COLUMNS, CELL_ROWS, LANE_COLUMN, LANE_ROWS, WAY_OUT_SLABS } from '../maze-place.constants';
import { GROUND, PLANTS, SLAB } from '../maze-tiles.constants';
import type { TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { PATCH_CHANCE, PATCH_TILES, PLANT_CHANCE } from './put-plants.constants';

const isField = (tile: number): boolean => {
  const { column, row } = columnRowOf(tile);
  const isLane = column >= LANE_COLUMN && row >= LANE_ROWS.from;
  return column <= CELL_COLUMNS.to && row >= CELL_ROWS.from && row <= CELL_ROWS.to && !isLane;
};

const patchOf = (tile: number): number => {
  const { column, row } = columnRowOf(tile);
  return tileAt(Math.floor(column / PATCH_TILES), Math.floor(row / PATCH_TILES));
};

const putPlants = (map: TileMap, rng: Rng): void => {
  const patches = new Map<number, boolean>();
  for (const [tile, value] of map) {
    if (value !== GROUND || !isField(tile)) continue;
    const patch = patchOf(tile);
    const grows = patches.get(patch) ?? rng.next() < PATCH_CHANCE;
    patches.set(patch, grows);
    if (grows && rng.next() < PLANT_CHANCE) map.set(tile, itemAt(PLANTS, rng.int(PLANTS.length)));
  }
  for (const [column, row] of WAY_OUT_SLABS) map.set(tileAt(column, row), SLAB);
};

export { putPlants };
