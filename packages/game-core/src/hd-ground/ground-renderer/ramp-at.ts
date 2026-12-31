/* @layer bridge-wasm @kind logic */
import { fiveBit } from './five-bit';
import type { FiveBitColor } from './ground-renderer.type';

const rampAt = (ramp: readonly FiveBitColor[], level: number): FiveBitColor => {
  const low = Math.min(ramp.length - 1, Math.floor(level)), dark = ramp[low] ?? [0, 0, 0];
  return fiveBit.blend(dark, ramp[low + 1] ?? dark, level - low);
};

export { rampAt };
