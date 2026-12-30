/* @layer bridge-wasm @kind constants */
import type { GroundWind } from '../ground-sway';

const LOOK_EVERY_PICTURES = 3;
const STEP_BUDGET_MS = 2;
const KEPT_GROUNDS = 3;
const MOST_PATCHED_CELLS = 256;
const ENTRY_BYTES = 2;
const NO_WIND: GroundWind = { blow: 0, travel: 0, time: 0 };

export { ENTRY_BYTES, KEPT_GROUNDS, LOOK_EVERY_PICTURES, MOST_PATCHED_CELLS, NO_WIND, STEP_BUDGET_MS };
