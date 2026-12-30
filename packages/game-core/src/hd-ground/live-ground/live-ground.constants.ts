/* @layer bridge-wasm @kind constants */
import type { GroundParts } from '../ground-surfaces';

const ALL_PARTS: GroundParts = { hasGrass: true, hasStone: true };
const LOOK_EVERY_PICTURES = 3;
const STEP_BUDGET_MS = 2;
const KEPT_GROUNDS = 1;
const MOST_PATCHED_CELLS = 256;
const ENTRY_BYTES = 2;
const ROOM_KEYS = 0x1000;
const GLOOM_SHARE = 0.7;

export { ALL_PARTS, ENTRY_BYTES, GLOOM_SHARE, KEPT_GROUNDS, LOOK_EVERY_PICTURES, MOST_PATCHED_CELLS, ROOM_KEYS, STEP_BUDGET_MS };
