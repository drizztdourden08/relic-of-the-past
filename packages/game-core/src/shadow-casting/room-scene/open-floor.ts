/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { TilePixel } from './room-scene.type';

const openFloor = (isStanding: Uint8Array, floor: readonly TilePixel[]): Uint8Array => {
  const isFloor = new Uint8Array(ROOM_SIDE * ROOM_SIDE), open = new Uint8Array(ROOM_SIDE * ROOM_SIDE);
  for (const { x, y } of floor) isFloor[y * ROOM_SIDE + x] = 1;
  const isInThing = (x: number, y: number): boolean => isStanding[Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX)] === 1;
  const isFree = (from: TilePixel, across: number, down: number): boolean => {
    let { x, y } = from;
    while (isInThing(x, y)) {
      if (isFloor[y * ROOM_SIDE + x] !== 1) return false;
      x += across;
      y += down;
    }
    return true;
  };
  for (const pixel of floor) if (isFree(pixel, 0, -1) || isFree(pixel, -1, 0) || isFree(pixel, 1, 0)) open[pixel.y * ROOM_SIDE + pixel.x] = 1;
  return open;
};

export { openFloor };
