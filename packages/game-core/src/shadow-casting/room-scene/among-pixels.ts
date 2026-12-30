/* @layer bridge-wasm @kind logic */
import type { IsPixel, TilePixel } from './room-scene.type';
import { ROOM_SIDE } from './room-scene.constants';

const amongPixels = (pixels: readonly TilePixel[]): IsPixel => {
  const known = new Set(pixels.map(({ x, y }) => y * ROOM_SIDE + x));
  return (x, y) => known.has(y * ROOM_SIDE + x);
};

export { amongPixels };
