/* @layer renderer-hud @kind constants */
import type { GridShape } from './PauseItemGrid.type';

const SHARED_SHAPE: GridShape = { columns: 5, innerCols: 17, left: 2, outset: 0 };

const SPLIT_SHAPE: GridShape = { columns: 6, innerCols: 19, left: 1, outset: 1 };

const INNER_ROWS = 13;

export { INNER_ROWS, SHARED_SHAPE, SPLIT_SHAPE };
