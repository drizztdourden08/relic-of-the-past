/* @layer shared-game @kind logic */
import type { MapCell } from '../../data';
import { QUARTER_CELLS } from './map-view.constants';

const quarterOfCell = ([x, y]: MapCell): number => (y >= QUARTER_CELLS ? 2 : 0) + (x >= QUARTER_CELLS ? 1 : 0);

export { quarterOfCell };
