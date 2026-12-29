/* @layer shared-game @kind logic */
import { MAP_SCREEN_CELLS } from '../../data';
import type { MapCell } from '../../data';

const HALF = MAP_SCREEN_CELLS / 2;

const quarterOfCell = ([x, y]: MapCell): number => (y >= HALF ? 2 : 0) + (x >= HALF ? 1 : 0);

export { quarterOfCell };
