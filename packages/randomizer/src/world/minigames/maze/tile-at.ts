/* @layer shared-game @kind logic */
import { ROW_TILES } from './maze-place.constants';

const tileAt = (column: number, row: number): number => row * ROW_TILES + column;

export { tileAt };
