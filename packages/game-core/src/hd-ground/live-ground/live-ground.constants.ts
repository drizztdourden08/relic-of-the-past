/* @layer bridge-wasm @kind constants */
import type { GroundParts } from '../ground-surfaces';

const ALL_PARTS: GroundParts = { hasGrass: true, hasStone: true };
const LOOK_EVERY_PICTURES = 3;
const STEP_BUDGET_MS = 2;
const KEPT_GROUNDS = 1;
const MOST_PATCHED_CELLS = 256;
const ENTRY_BYTES = 2;

export { ALL_PARTS, ENTRY_BYTES, KEPT_GROUNDS, LOOK_EVERY_PICTURES, MOST_PATCHED_CELLS, STEP_BUDGET_MS };
