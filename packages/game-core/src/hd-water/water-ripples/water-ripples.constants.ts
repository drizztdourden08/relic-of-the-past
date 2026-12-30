/* @layer bridge-wasm @kind data */
const RIPPLE_COLS = 512;
const RIPPLE_ROWS = 256;
const CELL_PX = 2;
const MARGIN_CELLS = 24;
const STEP_MS = 1000 / 60;
const MOST_STEPS = 3;
const LONGEST_SLICE_MS = 1.5 * STEP_MS;

export { CELL_PX, LONGEST_SLICE_MS, MARGIN_CELLS, MOST_STEPS, RIPPLE_COLS, RIPPLE_ROWS, STEP_MS };
