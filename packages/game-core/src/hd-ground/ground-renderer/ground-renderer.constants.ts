/* @layer bridge-wasm @kind constants */
import type { FiveBitColor } from './ground-renderer.type';

const LIGHT_WOOD = 0x64;
const SAME_BLUE_SHARE = 0.15;
const PALE_SOIL: FiveBitColor = [1.2, 1.1, 0.8];

const FOOT_ROWS = 49;
const PARTS = 4;
const NO_ROW = 1e4;

export { FOOT_ROWS, LIGHT_WOOD, NO_ROW, PALE_SOIL, PARTS, SAME_BLUE_SHARE };
