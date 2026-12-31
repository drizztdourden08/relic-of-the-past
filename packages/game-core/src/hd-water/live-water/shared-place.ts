/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { SHARED_PLACES } from './live-water.constants';
import type { TileBox, ViewMiddle } from './live-water.type';

const sharedPlace = (area: number, [x, y]: ViewMiddle): TileBox | null => {
  const col = x / TILE_PX, row = y / TILE_PX;
  return SHARED_PLACES.get(area)?.find(([left, top, right, bottom]) => col >= left && col < right && row >= top && row < bottom) ?? null;
};

export { sharedPlace };
