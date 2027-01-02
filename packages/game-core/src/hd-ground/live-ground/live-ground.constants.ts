/* @layer bridge-wasm @kind constants */
import type { GroundParts } from '../ground-surfaces';

const ALL_PARTS: GroundParts = { hasGrass: true, hasStone: true, hasFloors: true, hasWalls: true, hasSpikes: true };
const PART_NAMES = ['hasGrass', 'hasStone', 'hasFloors', 'hasWalls', 'hasSpikes'] as const;
const STEP_BUDGET_MS = 2;
const UNSEEN_BUDGET_MS = 10;
const KEPT_GROUNDS = 1;
const MOST_PATCHED_CELLS = 256;
const ENTRY_BYTES = 2;
const ROOM_KEYS = 0x1000;
const ROOM_MODULE = 7;
const LEFT_ALONE: ReadonlySet<number> = new Set([0x80]);

export { ALL_PARTS, ENTRY_BYTES, KEPT_GROUNDS, LEFT_ALONE, MOST_PATCHED_CELLS, PART_NAMES, ROOM_KEYS, ROOM_MODULE, STEP_BUDGET_MS, UNSEEN_BUDGET_MS };
