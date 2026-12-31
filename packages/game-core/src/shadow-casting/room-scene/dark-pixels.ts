/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { PIXEL_WAYS, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { ColorAt } from './room-scene.type';

const darkPixels = (group: readonly number[], colorAt: ColorAt): number[] => {
  const cols = group.map((cell) => cell % ROOM_TILES), rows = group.map((cell) => Math.floor(cell / ROOM_TILES));
  const left = (Math.min(...cols) - 1) * TILE_PX, right = (Math.max(...cols) + 2) * TILE_PX;
  const top = (Math.min(...rows) - 1) * TILE_PX, bottom = (Math.max(...rows) + 2) * TILE_PX;
  const at = (pixel: number): string => colorAt(pixel % ROOM_SIDE, Math.floor(pixel / ROOM_SIDE)).join();
  const start = (top + TILE_PX) * ROOM_SIDE + left + TILE_PX, color = at(start), seen = new Set([start]);
  const isIn = (pixel: number): boolean => {
    const x = pixel % ROOM_SIDE, y = Math.floor(pixel / ROOM_SIDE);
    return x >= left && x < right && y >= top && y < bottom && at(pixel) === color;
  };
  for (const pixel of seen) for (const way of PIXEL_WAYS) if (!seen.has(pixel + way) && isIn(pixel + way)) seen.add(pixel + way);
  return [...seen];
};

export { darkPixels };
