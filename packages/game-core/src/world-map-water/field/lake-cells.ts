/* @layer bridge-wasm @kind logic */
import { spreadRegion } from './spread-region';
import type { WaterField } from '../world-map-water.type';

const LAKE_DEPTH = 7;
const POND_CELLS = 260;

const lakeCells = (bodies: readonly (readonly number[])[], depth: Uint8Array, water: Uint8Array, size: WaterField['size']): Set<number> => {
  const middles = bodies.flat().filter((at) => (depth[at] ?? 0) >= LAKE_DEPTH);
  const lakes = spreadRegion(middles, water, size, LAKE_DEPTH);
  const ponds = bodies.filter((body) => body.length < POND_CELLS && isRound(body, size));
  return new Set([...lakes, ...ponds.flat()]);
};

const isRound = (body: readonly number[], size: number): boolean => {
  const xs = body.map((at) => at % size);
  const ys = body.map((at) => Math.floor(at / size));
  const wide = Math.max(...xs) - Math.min(...xs) + 1;
  const tall = Math.max(...ys) - Math.min(...ys) + 1;
  return Math.max(wide, tall) < Math.min(wide, tall) * 3;
};

export { lakeCells };
