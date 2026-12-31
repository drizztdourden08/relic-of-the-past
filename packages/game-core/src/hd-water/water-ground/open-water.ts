/* @layer bridge-wasm @kind logic */
import { EDGE_FADE, LAKE_REACH } from './water-ground.constants';
import { stepsFrom } from './steps-from';

const openWater = (wet: readonly boolean[], cols: number): Uint8Array => {
  const fromShore = stepsFrom(wet.map((is) => !is), cols);
  const fromMiddle = stepsFrom(fromShore.map((steps) => steps >= LAKE_REACH), cols);
  const rows = wet.length / cols;
  const fromEdge = (at: number): number => Math.min(at % cols, cols - 1 - at % cols, Math.floor(at / cols), rows - 1 - Math.floor(at / cols));
  return Uint8Array.from(fromMiddle, (steps, at) => Math.max(0, Math.min(1, (LAKE_REACH + 2 - steps) / 4, fromEdge(at) / EDGE_FADE)) * 255);
};

export { openWater };
