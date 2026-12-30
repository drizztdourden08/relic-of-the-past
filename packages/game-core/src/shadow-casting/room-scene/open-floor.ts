/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { ROOM_TILES } from './room-scene.constants';
import type { IsPixel } from './room-scene.type';

const openFloor = (isStanding: Uint8Array, isFloor: IsPixel): IsPixel => {
  const isInThing: IsPixel = (x, y) => isStanding[Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX)] === 1;
  const isFree = (from: { x: number; y: number }, step: { x: number; y: number }): boolean => {
    let { x, y } = from;
    while (isInThing(x, y)) {
      if (!isFloor(x, y)) return false;
      x += step.x;
      y += step.y;
    }
    return true;
  };
  return (x, y) => isFloor(x, y) && [{ x: 0, y: -1 }, { x: -1, y: 0 }, { x: 1, y: 0 }].some((step) => isFree({ x, y }, step));
};

export { openFloor };
