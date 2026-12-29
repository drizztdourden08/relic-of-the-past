/* @layer bridge-wasm @kind logic */
import { neighboursOf } from './neighbours-of';

const bankDistance = (water: Uint8Array, size: number): Uint8Array => {
  const depth = new Uint8Array(size * size);
  let ring: number[] = [];
  water.forEach((isWater, at) => {
    if (!isWater) return;
    const around = neighboursOf(at, size);
    if (around.length < 8 || around.some((next) => !water[next])) ring.push(at);
  });
  for (let step = 1; ring.length > 0; step++) {
    const inner = new Set<number>();
    for (const at of ring) depth[at] = step;
    for (const at of ring) for (const next of neighboursOf(at, size)) if (water[next] && !depth[next]) inner.add(next);
    ring = [...inner];
  }
  return depth;
};

export { bankDistance };
