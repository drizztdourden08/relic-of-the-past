/* @layer bridge-wasm @kind logic */
import { neighboursOf } from './neighbours-of';

const spreadRegion = (from: readonly number[], water: Uint8Array, size: number, steps: number): Set<number> => {
  const region = new Set(from);
  let front = [...from];
  for (let step = 0; step < steps && front.length > 0; step++) {
    front = front.flatMap((at) => neighboursOf(at, size)).filter((at) => {
      if (!water[at] || region.has(at)) return false;
      region.add(at);
      return true;
    });
  }
  return region;
};

export { spreadRegion };
