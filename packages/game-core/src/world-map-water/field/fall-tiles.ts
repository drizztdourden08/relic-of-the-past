/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../world-map-water.constants';

const FALL_LIGHTS = 6;
const FALL_WATER = 40;

const fallTiles = (water: Uint8Array, isLight: Uint8Array, depth: Uint8Array, size: number): Set<number> => {
  const lights = new Map<number, number>();
  const cells = new Map<number, number>();
  const add = (counts: Map<number, number>, tile: number): void => { counts.set(tile, (counts.get(tile) ?? 0) + 1); };
  water.forEach((isWater, at) => {
    if (!isWater) return;
    const tile = Math.floor(at / size / TILE_PX) * size + Math.floor((at % size) / TILE_PX);
    add(cells, tile);
    if (isLight[at] && (depth[at] ?? 0) > 1) add(lights, tile);
  });
  return new Set([...lights].filter(([tile, count]) => count >= FALL_LIGHTS && (cells.get(tile) ?? 0) >= FALL_WATER).map(([tile]) => tile));
};

export { fallTiles };
