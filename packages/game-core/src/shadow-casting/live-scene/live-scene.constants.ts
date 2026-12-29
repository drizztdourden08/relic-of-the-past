/* @layer bridge-wasm @kind constants */
const LIT_MODULES: ReadonlySet<number> = new Set([0x09, 0x0b]);
const PAUSE_MODULE = 0x0e;
const FADE_PER_MS = 1 / 260;
const LOOK_EVERY_FRAMES = 6;
const LONGEST_STEP_MS = 100;
const AREA_GRID = 8;
const AREA_PX = 512;
const DARK_WORLD_BIT = 0x40;
const NO_AREA = -1;

export { AREA_GRID, AREA_PX, DARK_WORLD_BIT, FADE_PER_MS, LIT_MODULES, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, NO_AREA, PAUSE_MODULE };
