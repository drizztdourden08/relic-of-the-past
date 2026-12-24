/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID, STAND_SIDES, UNREACHED, WALK_STEP } from './hand-play.constants';
import type { StandSpot, StandTest } from './hand-play.type';
import { isReached } from './is-reached';
import type { StandQuery } from './stand-spot.type';

const standTiles = ({ tile, walk, backs, sides = STAND_SIDES }: StandQuery): GridPos[] => {
  const step = WALK_STEP[walk];
  return backs.flatMap((back) => sides.map((side) => ({
    row: tile.row - step.row * back + Math.abs(step.col) * side,
    col: tile.col - step.col * back + Math.abs(step.row) * side,
  })));
};

const spotAt = ({ reachable, distances }: StandQuery, canStand: StandTest, tile: GridPos): StandSpot | null => {
  if (!isReached(reachable, tile.row, tile.col) || !canStand(tile)) return null;
  const steps = distances[tile.row * GRID + tile.col] ?? UNREACHED;
  return steps === UNREACHED ? null : { tile, steps };
};

const standSpot = (query: StandQuery): StandSpot | null => {
  const tiles = standTiles(query);
  for (const canStand of query.standTests) {
    for (const tile of tiles) {
      const spot = spotAt(query, canStand, tile);
      if (spot) return spot;
    }
  }
  return null;
};

export { standSpot };
