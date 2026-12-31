/* @layer bridge-wasm @kind constants */
const PRESS_COLS = 384;
const PRESS_ROWS = 192;
const PRESS_CELL_PX = 4;
const PRESS_SIZE = { cols: PRESS_COLS, rows: PRESS_ROWS, cellPx: PRESS_CELL_PX, margin: 12 } as const;
const FOOT_LIMIT = 24;
const PARTS = 4;
const REACH_SHARE = 1.25;
const LEAST_REACH_PX = 7;
const FLYING_PX = 6;
const FASTEST = 3;

export {
  FASTEST, FLYING_PX, FOOT_LIMIT, LEAST_REACH_PX, PARTS, PRESS_CELL_PX, PRESS_COLS, PRESS_ROWS, PRESS_SIZE, REACH_SHARE,
};
