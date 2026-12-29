/* @layer shared-game @kind logic */
import { columnRowOf } from '../column-row-of';
import { CELL_ROWS } from '../maze-place.constants';
import { HEDGE_TILES, STUMP } from '../maze-tiles.constants';
import type { TileMap } from '../maze.type';
import { LAST_COLUMN } from './put-stump.constants';

const putStump = (map: TileMap, walls: ReadonlySet<number>, cell: number): boolean => {
  const { column, row } = columnRowOf(cell);
  const rest = STUMP.slice(1).map(([offset]) => cell + offset);
  const fits = column <= LAST_COLUMN && row < CELL_ROWS.to
    && rest.every((tile) => walls.has(tile) && !HEDGE_TILES.has(map.get(tile) ?? 0));
  if (fits) for (const [offset, tile] of STUMP) map.set(cell + offset, tile);
  return fits;
};

export { putStump };
