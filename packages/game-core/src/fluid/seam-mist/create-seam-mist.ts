/* @layer bridge-wasm @kind logic */
import { windNow } from '../../wind-now';
import { CALM_SPEED, LONGEST_STEP, MILLISECONDS, SPEED_A_STRENGTH } from './seam-mist.constants';
import type { SeamMist, TellDrift } from './seam-mist.type';

/** Carries the clouds at the foot of Death Mountain along with the wind. `time` is in milliseconds and stands still in a pause. */
const createSeamMist = (tell: TellDrift): SeamMist => {
  const now = { time: 0, right: 0, down: 0 };
  return {
    step: (time) => {
      const passed = Math.min(LONGEST_STEP, Math.max(0, time - now.time) / MILLISECONDS), { way, strength } = windNow.now();
      const far = passed * (CALM_SPEED + strength * SPEED_A_STRENGTH);
      now.time = time;
      now.right += way[0] * far;
      now.down += way[1] * far;
      tell(Math.round(now.right), Math.round(now.down));
    },
  };
};

export { createSeamMist };
