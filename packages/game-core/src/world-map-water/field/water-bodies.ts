/* @layer bridge-wasm @kind logic */
import { RIVER } from '../world-map-water.constants';
import { spreadRegion } from './spread-region';

const waterBodies = (water: Uint8Array, size: number): number[][] => {
  const seen = new Set<number>();
  const bodies: number[][] = [];
  water.forEach((isWater, at) => {
    if (!isWater || seen.has(at)) return;
    const body = [...spreadRegion([at], water, size, size * size)];
    body.forEach((cell) => seen.add(cell));
    if (body.length >= RIVER.leastCells) bodies.push(body);
  });
  return bodies.sort((a, b) => b.length - a.length);
};

export { waterBodies };
