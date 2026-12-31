/* @layer bridge-wasm @kind constants */
import type { FireAir } from './fire-air.type';

const TRAIL_POINTS = 9;
const TRAIL_MS = 3200;
const PICTURE_MS = 1000 / 60;
const LONGEST_STEP_MS = 100;
const LEAN = { share: 11, most: 5.5, softMs: 260 } as const;
const RAIN_LOWERS = 0.38;
const STILL_AIR: FireAir = { trail: new Float32Array(TRAIL_POINTS * 2), lean: 0, tall: 1 };

export { LEAN, LONGEST_STEP_MS, PICTURE_MS, RAIN_LOWERS, STILL_AIR, TRAIL_MS, TRAIL_POINTS };
