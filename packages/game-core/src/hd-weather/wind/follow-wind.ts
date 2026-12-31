/* @layer bridge-wasm @kind logic */
import { speedOf } from './speed-of';
import { GUST_SHARE, LONGEST_STEP_MS } from './wind.constants';
import type { Air, Wind } from './wind.type';

const followWind = ({ drift }: Wind, { strength, way: [x, y], wave }: Air, passed: number): Wind => {
  const speed = speedOf(strength), lean = speed * (1 + GUST_SHARE * (2 * wave - 1)), far = speed * Math.min(LONGEST_STEP_MS, Math.max(0, passed)) / 1000;
  return { push: [x * lean, y * lean], drift: [drift[0] + x * far, drift[1] + y * far] };
};

export { followWind };
