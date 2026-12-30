/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { ROOF_MARK, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const markRoof = (sky: Uint8Array, isRoof: Uint8Array): void => {
  for (const [cell, roof] of isRoof.entries()) {
    if (!roof) continue;
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) sky.fill(ROOF_MARK, start + row * ROOM_SIDE, start + row * ROOM_SIDE + TILE_PX);
  }
};

export { markRoof };
