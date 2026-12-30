/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { FEET, FOOT_PARTS, LONGEST_FOOT_PX, SWIMMING_KINDS } from './live-water.constants';

const feetOf = ({ casts }: CoreLightFrame): Float32Array => {
  const out = new Float32Array(FEET * FOOT_PARTS);
  const standing = casts.flatMap(({ kind, height, left, right, bottom, ground }, at) => {
    if (!SWIMMING_KINDS.has(kind) || height !== 0 || right < left) return [];
    return [[(left + right + 1) / 2, ground >= 0 ? ground : bottom, Math.min(LONGEST_FOOT_PX, (right - left + 1) / 2), at + 1]];
  });
  out.set(standing.slice(0, FEET).flat());
  return out;
};

export { feetOf };
