/* @layer bridge-wasm @kind constants */
import type { GroundParts } from '../ground-surfaces';

const ALL_PARTS: GroundParts = { hasGrass: true, hasStone: true, hasFloors: true, hasWalls: true };
const STEP_BUDGET_MS = 2;
const KEPT_GROUNDS = 1;
const MOST_PATCHED_CELLS = 256;
const ENTRY_BYTES = 2;
const BESIDE_WINDOW = 192;
const ROOM_KEYS = 0x1000;
const LEFT_ALONE: ReadonlySet<number> = new Set([0x80]);

export { ALL_PARTS, BESIDE_WINDOW, ENTRY_BYTES, KEPT_GROUNDS, LEFT_ALONE, MOST_PATCHED_CELLS, ROOM_KEYS, STEP_BUDGET_MS };
