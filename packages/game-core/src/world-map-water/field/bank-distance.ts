/* @layer bridge-wasm @kind logic */
import { neighboursOf } from './neighbours-of';

const bankDistance = (water: Uint8Array, size: number): Uint8Array => {
  const depth = new Uint8Array(size * size);
  const isBank = (at: number): boolean => {
    const around = neighboursOf(at, size);
    return around.length < 8 || around.some((next) => !water[next]);
  };
  let ring = [...water.keys()].filter((at) => water[at] && isBank(at));
  for (let step = 1; ring.length > 0; step++) {
    ring.forEach((at) => { depth[at] = step; });
    const inner = ring.flatMap((at) => neighboursOf(at, size)).filter((at) => water[at] && !depth[at]);
    ring = [...new Set(inner)];
  }
  return depth;
};

export { bankDistance };
