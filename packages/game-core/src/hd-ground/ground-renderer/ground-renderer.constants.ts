/* @layer bridge-wasm @kind constants */
import type { FiveBitColor, ToneMix } from './ground-renderer.type';

const LIGHT_WOOD = 0x64;
const CREST_LIFT: FiveBitColor = [1, 1, 0.5];
const TONES_PER_LAND = 32;
const TONES_PER_PAIR = 8;
const PAIRS_PER_ROW = 31;
const SAME_BLUE_SHARE = 0.15;
const PALE_SOIL: FiveBitColor = [1.2, 1.1, 0.8];

const WALL_STEPS = 41;
const WALL_TONE_STEP = 0.1;
const FOOT_STEPS = 16;
const FOOT_TONE_STEP = 0.2;
const LIP_SHARES: readonly number[] = [0.85, 0.5, 0.75];
const MOSS_STEPS: readonly number[] = [2.5, 3, 3.5, 4];
const MOSS_SHARES: readonly number[] = [0.38, 0.6];
const ROOM_WALL_RAMP: readonly number[] = [0x29, 0x2a, 0x2b, 0x2c, 0x2d];
const FOOT_RAMP: readonly number[] = [9, 13, 15, 14];
const EARTH_RAMP: readonly number[] = [10, 11, 12];
const WALL_SLOT = 4;
const FOOT_LANDS = [{ slot: 6, row: 3 }, { slot: 7, row: 4 }] as const;
const FOOT_ROWS = 49;
const PARTS = 4;
const EARTH_MIXES: readonly ToneMix[] = [
  [14, 'ground', 'high', 0.45], [16, 'ground', 'low', 0.5], [17, 'low', 'low', 0], [18, 'low', 'black', 0.3], [19, 'ground', 'high', 0.85],
];
const SAND_MIXES: readonly ToneMix[] = [
  [2, 'ground', 'black', 0.08], [3, 'ground', 'black', 0.14], [4, 'ground', 'black', 0.2],
  [19, 'high', 'high', 0], [20, 'ground', 'high', 0.5], [21, 'high', 'ground', -0.25], [22, 'ground', 'black', 0.06],
];
const NO_ROW = 1e4;
const ARRIVAL_MS = 450;

export {
  ARRIVAL_MS, CREST_LIFT, EARTH_MIXES, EARTH_RAMP, FOOT_LANDS, FOOT_RAMP, FOOT_ROWS, FOOT_STEPS, FOOT_TONE_STEP, LIGHT_WOOD, LIP_SHARES, MOSS_SHARES, MOSS_STEPS, NO_ROW, PAIRS_PER_ROW, PALE_SOIL, PARTS, ROOM_WALL_RAMP, SAME_BLUE_SHARE, SAND_MIXES,
  TONES_PER_LAND, TONES_PER_PAIR, WALL_SLOT, WALL_STEPS, WALL_TONE_STEP,
};
