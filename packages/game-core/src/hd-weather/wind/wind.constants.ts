/* @layer bridge-wasm @kind constants */
import type { Wind } from './wind.type';

const WIND_WAY = { x: 0.94, y: 0.34 } as const;
const CALM_SPEED = 7;
const STORM_SPEED = 21;
const GUST_SHARE = 0.38;
const GUST_WAVES: readonly { perMs: number; share: number }[] = [
  { perMs: 1 / 2900, share: 0.6 },
  { perMs: 1 / 1130, share: 0.4 },
];
const LONGEST_STEP_MS = 100;
const STILL: Wind = { push: [0, 0], drift: [0, 0] };

export { CALM_SPEED, GUST_SHARE, GUST_WAVES, LONGEST_STEP_MS, STILL, STORM_SPEED, WIND_WAY };
