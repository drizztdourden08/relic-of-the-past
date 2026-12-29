/* @layer shared-game @kind logic */
import type { Rng } from '../../../../rng';
import { BOTTOM_FENCE } from '../maze-place.constants';
import { HEDGE } from '../maze-tiles.constants';
import type { TileMap } from '../maze.type';
import { tileAt } from '../tile-at';
import { LEAST_HEDGE, MOST_HEDGE, MOST_HEDGES } from './hedge.constants';
import { wallRuns } from './wall-runs';

const pieceAt = (at: number, length: number): number => {
  if (at === 0) return HEDGE.top;
  return at === length - 1 ? HEDGE.end : HEDGE.middle;
};

const isHedge = (run: readonly number[]): boolean =>
  run.length >= LEAST_HEDGE && run.length <= MOST_HEDGE && run.every((tile) => tile < tileAt(0, BOTTOM_FENCE.row));

const putHedges = (map: TileMap, walls: ReadonlySet<number>, rng: Rng): void => {
  const hedges = rng.shuffle(wallRuns(walls).filter(isHedge)).slice(0, MOST_HEDGES);
  for (const run of hedges) run.forEach((tile, at) => map.set(tile, pieceAt(at, run.length)));
};

export { putHedges };
