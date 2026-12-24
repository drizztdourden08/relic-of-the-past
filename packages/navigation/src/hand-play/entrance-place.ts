/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import type { ExitPlace } from './exit-place.type';
import { ENTRANCE_BACKS, LANE_CENTRE } from './hand-play.constants';
import { openLanes } from './open-lanes';
import { standSpot } from './stand-spot';
import type { ExitPass } from './to-hand-exit.type';

const entrancePlace = (tile: GridPos, pass: ExitPass): ExitPlace => {
  const { reachable, distances, standTests } = pass;
  const lanes = openLanes(tile, pass);
  for (const { walk, side, backs, gate } of lanes) {
    const lane = { row: tile.row, col: tile.col + side };
    const stand = standSpot({ reachable, distances, standTests, backs, sides: LANE_CENTRE, tile: lane, walk });
    if (stand) return { tile, walk, stand, gate };
  }
  if (lanes[0]) return { tile, walk: lanes[0].walk, stand: null };
  const stand = standSpot({ reachable, distances, standTests, backs: ENTRANCE_BACKS, tile, walk: 'up' });
  return { tile, walk: 'up', stand, gate: 'shut' };
};

export { entrancePlace };
