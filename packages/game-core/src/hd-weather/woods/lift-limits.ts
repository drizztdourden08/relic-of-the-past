/* @layer bridge-wasm @kind logic */
import { HALF_STEPS, HIGHEST_RISE, LEAST_LIFT, LIFT_PER_PIXEL, THIN_RUN } from './woods.constants';

const liftLimits = (rise: Uint8Array, width: number): Uint8Array => {
  const limits = new Uint8Array(rise.length), runs = new Uint8Array(rise.length), highest = HIGHEST_RISE * HALF_STEPS;
  for (let at = 0; at < rise.length; at += 1) {
    const own = rise[at] ?? 0;
    if (own === 0) continue;
    const above = runs[at - width] ?? 0, run = above === 0 ? own : above;
    runs[at] = run;
    limits[at] = Math.min(highest, own + Math.max(LEAST_LIFT, (run - THIN_RUN) * LIFT_PER_PIXEL));
  }
  return limits;
};

export { liftLimits };
