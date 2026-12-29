/* @layer shared-game @kind constants */
import { CELL_STEP, ROW_TILES } from '../maze-place.constants';

const STEPS: readonly number[] = [-ROW_TILES, ROW_TILES, -1, 1].map((step) => step * CELL_STEP);

export { STEPS };
