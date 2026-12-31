/* @layer bridge-wasm @kind constants */
import type { LandReach } from './joined-land.type';

const WORLD_PX = 4096;
const WINDOW_STEP = 128;
const SEEN_BESIDE: Readonly<Record<LandReach, number>> = { full: 320, near: 128 };
const MOST_LAMPS = 40;
const SMOOTH_PX = 3;
const MOST_LEVELLED = 24;

export { MOST_LAMPS, MOST_LEVELLED, SEEN_BESIDE, SMOOTH_PX, WINDOW_STEP, WORLD_PX };
