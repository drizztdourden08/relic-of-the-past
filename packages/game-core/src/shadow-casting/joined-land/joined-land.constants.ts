/* @layer bridge-wasm @kind constants */
import type { LandReach } from './joined-land.type';

const WORLD_PX = 4096;
const WINDOW_STEP = 128;
const SEEN_BESIDE: Readonly<Record<LandReach, number>> = { full: 320, near: 128, rainGround: 140, ground: 152, puddles: 164, water: 176, woods: 188 };
const MOST_LAMPS = 40;
const WAIT_PX = 80;

export { MOST_LAMPS, SEEN_BESIDE, WAIT_PX, WINDOW_STEP, WORLD_PX };
