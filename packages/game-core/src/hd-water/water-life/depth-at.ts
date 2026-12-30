/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { DEEP } from '../water-ground';
import type { WaterPlace } from '../water-ground';
import type { Depth } from './water-life.type';

const depthAt = (places: readonly WaterPlace[], x: number, y: number): Depth => {
  for (const { ground, home } of places) {
    const col = Math.floor((x - home[0]) / TILE_PX), row = Math.floor((y - home[1]) / TILE_PX);
    if (col < 0 || row < 0 || col >= ground.cols || row >= ground.rows) continue;
    const depth = ground.depths[row * ground.cols + col] ?? 0;
    if (depth > 0) return depth === DEEP ? 'deep' : 'shallow';
  }
  return 'dry';
};

export { depthAt };
