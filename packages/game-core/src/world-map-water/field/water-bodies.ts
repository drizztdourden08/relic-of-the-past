/* @layer bridge-wasm @kind logic */
import { spreadRegion } from './spread-region';

const waterBodies = (water: Uint8Array, size: number): number[][] => {
  const seen = new Set<number>();
  const bodies: number[][] = [];
  water.forEach((isWater, at) => {
    if (!isWater || seen.has(at)) return;
    const body = [...spreadRegion([at], water, size, size * size)];
    body.forEach((cell) => seen.add(cell));
    bodies.push(body);
  });
  return bodies;
};

export { waterBodies };
