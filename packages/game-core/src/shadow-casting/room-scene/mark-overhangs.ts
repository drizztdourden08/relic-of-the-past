/* @layer bridge-wasm @kind logic */
import { OWN_MARK, SHADE_MARKS } from './room-scene.constants';

const markOverhangs = (feet: Uint8Array, shade: Float32Array): void => {
  for (const [at, over] of shade.entries()) {
    const mark = feet[at] ?? 0;
    if (over <= 0 || mark >= OWN_MARK) continue;
    feet[at] = Math.round((1 - (1 - mark / SHADE_MARKS) * (1 - over)) * SHADE_MARKS);
  }
};

export { markOverhangs };
