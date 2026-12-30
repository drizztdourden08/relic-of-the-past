/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { ROOM_TILES } from './room-scene.constants';

const FULL = 255;

const markRoof = (sky: Uint8Array, isRoof: Uint8Array): void => {
  const width = ROOM_TILES * TILE_PX;
  for (const [cell, roof] of isRoof.entries()) {
    if (!roof) continue;
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * width + (cell % ROOM_TILES) * TILE_PX;
    for (let row = 0; row < TILE_PX; row += 1) sky.fill(FULL, start + row * width, start + row * width + TILE_PX);
  }
};

export { markRoof };
