/* @layer bridge-wasm @kind logic */
import { HIGHEST_RISE } from './woods.constants';

const shareFeet = (rise: Uint8Array, width: number): Uint8Array => {
  const out = rise.slice();
  for (let start = 0; start < out.length; start += width) {
    for (const step of [1, -1]) {
      let kept = 0;
      for (let place = 0; place < width; place += 1) {
        const at = start + (step === 1 ? place : width - 1 - place), own = out[at] ?? 0;
        kept = own === 0 ? 0 : Math.max(own, kept - (place & 1));
        out[at] = Math.min(HIGHEST_RISE, kept);
      }
    }
  }
  return out;
};

export { shareFeet };
