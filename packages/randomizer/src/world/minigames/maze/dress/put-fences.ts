/* @layer shared-game @kind logic */
import { SLOPE_NODES } from '../maze-place.constants';
import { DOUBLE_POST, FENCE } from '../maze-tiles.constants';
import type { TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { fencePiece } from './fence-piece';

const HALF_PIECES: ReadonlySet<number | undefined> = new Set<number | undefined>([FENCE.post, FENCE.down]);

const putFences = (map: TileMap, walls: ReadonlySet<number>): void => {
  for (const tile of walls) map.set(tile, fencePiece(walls, tile));
  for (const [column, row] of SLOPE_NODES) {
    const tile = tileAt(column, row);
    if (walls.has(tile) && HALF_PIECES.has(map.get(tile))) map.set(tile, DOUBLE_POST);
  }
};

export { putFences };
