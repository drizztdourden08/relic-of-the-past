/* @layer shared-game @kind logic */
import { LANE_COLUMN, LANE_ROWS } from '../maze-place.constants';
import { BUSH } from '../maze-tiles.constants';
import type { MazeEntry, TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { dressEnds } from './dress-ends';
import type { MazeToDress } from './dress-maze.type';
import { putFences } from './put-fences';
import { putHedges } from './put-hedges';
import { putPlants } from './put-plants';
import { wallTiles } from './wall-tiles';

const dressMaze = ({ field, cells, plan, rng, settings }: MazeToDress): { map: TileMap; finds: readonly MazeEntry[] } => {
  const map: TileMap = new Map(field);
  const walls = wallTiles(field, cells, plan);
  putFences(map, walls);
  for (let row: number = LANE_ROWS.from; row <= LANE_ROWS.to; row += 1) map.set(tileAt(LANE_COLUMN, row), BUSH);
  putHedges(map, walls, rng);
  const finds = dressEnds({ map, cells, walls, plan, rng, settings });
  putPlants(map, rng);
  return { map, finds };
};

export { dressMaze };
