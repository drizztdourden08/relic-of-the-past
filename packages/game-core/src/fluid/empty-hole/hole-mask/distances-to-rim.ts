/* @layer bridge-wasm @kind logic */
import { FARTHEST } from './hole-mask.constants';

const STRAIGHT = 3, SLANTED = 4;

const reach = (near: Uint16Array, at: number, from: number, cost: number): void => {
  if (near[from] + cost < near[at]) near[at] = near[from] + cost;
};

const distancesToRim = (isHole: Uint8Array, side: number): Uint8Array => {
  const near = Uint16Array.from(isHole, (hole) => (hole ? FARTHEST * STRAIGHT : 0));
  for (let y = 1; y < side - 1; y += 1) {
    for (let x = 1; x < side - 1; x += 1) {
      const at = y * side + x;
      reach(near, at, at - 1, STRAIGHT);
      reach(near, at, at - side, STRAIGHT);
      reach(near, at, at - side - 1, SLANTED);
      reach(near, at, at - side + 1, SLANTED);
    }
  }
  for (let y = side - 2; y > 0; y -= 1) {
    for (let x = side - 2; x > 0; x -= 1) {
      const at = y * side + x;
      reach(near, at, at + 1, STRAIGHT);
      reach(near, at, at + side, STRAIGHT);
      reach(near, at, at + side + 1, SLANTED);
      reach(near, at, at + side - 1, SLANTED);
    }
  }
  return Uint8Array.from(near, (cost) => Math.min(FARTHEST, Math.ceil(cost / STRAIGHT)));
};

export { distancesToRim };
