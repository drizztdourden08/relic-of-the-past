/* @layer bridge-wasm @kind logic */
import { FARTHEST } from './hole-mask.constants';

const distancesToTop = (isHole: Uint8Array, side: number): Uint8Array => {
  const above = new Uint8Array(isHole.length);
  for (let at = 0; at < isHole.length; at += 1) {
    if (isHole[at]) above[at] = Math.min(FARTHEST, (at < side ? 0 : above[at - side]) + 1);
  }
  return above;
};

export { distancesToTop };
