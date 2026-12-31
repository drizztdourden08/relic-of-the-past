/* @layer renderer-hud @kind constants */
import type { PauseGridShape } from './PauseItemGrid.type';

const INNER_ROWS = 13;
const GRID_ROWS = 4;
const HEADING_INSET = 2;

const USUAL_SHAPE: PauseGridShape = { innerCols: 17, columns: 5, inset: 2 };
const APART_SHAPE: PauseGridShape = { innerCols: 19, columns: 6, inset: 1 };

export { APART_SHAPE, GRID_ROWS, HEADING_INSET, INNER_ROWS, USUAL_SHAPE };
