/* @layer bridge-wasm @kind logic */
import type { GridPos, ReachState } from '@rotp/game-core';
import { GRID, STAND_BACK_TILES, STAND_RING, UNREACHED, WALK_STEP } from './hand-play.constants';
import type { StandSpot, WalkDirection } from './hand-play.type';
import { isReached } from './is-reached';
import { nearestReached } from './nearest-reached';

interface StandQuery {
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  tile: GridPos;
  walk: WalkDirection;
}

const spotAt = ({ reachable, distances }: StandQuery, tile: GridPos | null): StandSpot | null => {
  if (!tile || !isReached(reachable, tile.row, tile.col)) return null;
  const steps = distances[tile.row * GRID + tile.col] ?? UNREACHED;
  return steps === UNREACHED ? null : { tile, steps };
};

const standSpot = (query: StandQuery): StandSpot | null => {
  const { reachable, tile, walk } = query;
  const step = WALK_STEP[walk];
  for (let back = STAND_BACK_TILES; back >= 0; back--) {
    const spot = spotAt(query, { row: tile.row - step.row * back, col: tile.col - step.col * back });
    if (spot) return spot;
  }
  return spotAt(query, nearestReached(reachable, tile, STAND_RING));
};

export { standSpot };
export type { StandQuery };
