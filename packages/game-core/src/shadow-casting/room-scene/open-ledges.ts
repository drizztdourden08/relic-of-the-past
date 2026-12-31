/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from '../height-scene';
import { ROOM_SIDE, ROOM_TILES, STANDING_SOFT_PX } from './room-scene.constants';

const openLedges = (base: GroundBase): GroundBase => {
  const plan = base.plan.slice();
  const lower = (cell: number): void => {
    const left = (cell % ROOM_TILES) * TILE_PX - STANDING_SOFT_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX - STANDING_SOFT_PX, side = TILE_PX + STANDING_SOFT_PX * 2;
    for (let y = Math.max(0, top); y < Math.min(ROOM_SIDE, top + side); y += 1) {
      for (let x = Math.max(0, left); x < Math.min(ROOM_SIDE, left + side); x += 1) {
        const at = y * ROOM_SIDE + x;
        plan[at] = Math.min(plan[at] ?? 0, base.heights[at] ?? 0);
      }
    }
  };
  for (const [cell, tile] of base.tiles.entries()) if (tile === 'cliff') lower(cell);
  return { ...base, plan };
};

export { openLedges };
