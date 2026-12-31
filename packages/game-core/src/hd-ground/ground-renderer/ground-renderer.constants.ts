/* @layer bridge-wasm @kind constants */
import type { FiveBitColor, ToneMix } from './ground-renderer.type';

const LIGHT_WOOD = 0x64;
const CREST_LIFT: FiveBitColor = [1, 1, 0.5];
const TONES_PER_LAND = 32;
const TONES_PER_PAIR = 8;
const PAIRS_PER_ROW = 31;
const SAME_BLUE_SHARE = 0.15;
const PALE_SOIL: FiveBitColor = [1.2, 1.1, 0.8];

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

export { CREST_LIFT, EARTH_MIXES, FOOT_ROWS, LIGHT_WOOD, NO_ROW, PAIRS_PER_ROW, PALE_SOIL, PARTS, SAME_BLUE_SHARE, SAND_MIXES, TONES_PER_LAND, TONES_PER_PAIR };
