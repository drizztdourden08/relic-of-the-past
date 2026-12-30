/* @layer bridge-wasm @kind logic */
import { LAKE_REACH } from './water-ground.constants';
import { stepsFrom } from './steps-from';

const openWater = (wet: readonly boolean[], cols: number): Uint8Array => {
  const fromShore = stepsFrom(wet.map((is) => !is), cols);
  const fromMiddle = stepsFrom(fromShore.map((steps) => steps >= LAKE_REACH), cols);
  return Uint8Array.from(fromMiddle, (steps) => Math.max(0, Math.min(1, (LAKE_REACH + 2 - steps) / 4)) * 255);
};

export { openWater };
