/* @layer bridge-wasm @kind constants */
import type { FiveBitColor } from './ground-renderer.type';

const LIGHT_WOOD = 0x64;
const CREST_LIFT: FiveBitColor = [1, 1, 0.5];
const TONES_PER_LAND = 32;
const TONES_PER_PAIR = 8;
const PAIRS_PER_ROW = 31;
const SAME_BLUE_SHARE = 0.15;
const PALE_SOIL: FiveBitColor = [1.2, 1.1, 0.8];

const FOOT_ROWS = 49;
const PARTS = 4;
const NO_ROW = 1e4;

export { CREST_LIFT, FOOT_ROWS, LIGHT_WOOD, NO_ROW, PAIRS_PER_ROW, PALE_SOIL, PARTS, SAME_BLUE_SHARE, TONES_PER_LAND, TONES_PER_PAIR };
