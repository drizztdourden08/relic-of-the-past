/* @layer bridge-wasm @kind constants */
import type { Air, Wind } from './wind.type';

const SPEEDS: readonly number[] = [4, 6, 10, 19, 24, 28, 31, 34, 36, 38, 40];
const GUST_SHARE = 0.38;
const LONGEST_STEP_MS = 100;
const STILL: Wind = { push: [0, 0], drift: [0, 0] };
const CALM_AIR: Air = { strength: 1.25, way: [0.94, 0.34], wave: 0.5 };

export { CALM_AIR, GUST_SHARE, LONGEST_STEP_MS, SPEEDS, STILL };
