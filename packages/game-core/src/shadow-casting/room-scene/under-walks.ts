/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from '../height-scene';
import { ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const underWalks = (base: GroundBase, { below }: RoomLevels): GroundBase => {
  const plan = base.plan.slice();
  for (const [cell, level] of below.entries()) {
    if (level === null) continue;
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
    for (let row = start; row < start + TILE_PX * ROOM_SIDE; row += ROOM_SIDE) plan.fill(level, row, row + TILE_PX);
  }
  return { ...base, plan };
};

export { underWalks };
