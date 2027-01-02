/* @layer bridge-wasm @kind logic */
import { SLANTED, STRAIGHT } from './distances-to-rim.constants';
import { FARTHEST } from './hole-mask.constants';

const sweep = (near: Uint16Array, spots: Uint32Array, side: number, way: 1 | -1): void => {
  const beside = -way, above = -side * way, count = spots.length;
  for (let k = 0; k < count; k += 1) {
    const at = spots[way > 0 ? k : count - 1 - k] ?? 0;
    const straight = Math.min(near[at + beside] ?? 0, near[at + above] ?? 0) + STRAIGHT;
    const slanted = Math.min(near[at + above - 1] ?? 0, near[at + above + 1] ?? 0) + SLANTED;
    near[at] = Math.min(near[at] ?? 0, straight, slanted);
  }
};

const distancesToRim = (isHole: Uint8Array, spots: Uint32Array, side: number): Uint8Array => {
  const near = new Uint16Array(isHole.length), far = new Uint8Array(isHole.length);
  for (const at of spots) near[at] = FARTHEST * STRAIGHT;
  sweep(near, spots, side, 1);
  sweep(near, spots, side, -1);
  for (const at of spots) far[at] = Math.min(FARTHEST, Math.ceil((near[at] ?? 0) / STRAIGHT));
  return far;
};

export { distancesToRim };
