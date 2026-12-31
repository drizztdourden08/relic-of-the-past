/* @layer bridge-wasm @kind logic */
import { FARTHEST } from './hole-mask.constants';

const LEAST_EDGE = 10;

const distancesToTop = (isHole: Uint8Array, side: number): Uint8Array => {
  const above = new Uint8Array(isHole.length);
  for (let x = 0; x < side; x += 1) {
    let depth = 0, solid = LEAST_EDGE;
    for (let at = x; at < isHole.length; at += side) {
      solid = isHole[at] ? 0 : solid + 1;
      depth = solid >= LEAST_EDGE ? 0 : Math.min(FARTHEST, depth + 1);
      if (isHole[at]) above[at] = depth;
    }
  }
  return above;
};

export { distancesToTop };
