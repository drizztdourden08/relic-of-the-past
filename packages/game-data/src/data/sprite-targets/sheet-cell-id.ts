/* @layer shared-game @kind logic */
import { CELL_ID_RADIX, TILE_MASK } from './sprite-target-cells.constants';

const sheetCellId = (sheet: number, char: number): string =>
  `s${sheet}-${(char & TILE_MASK).toString(CELL_ID_RADIX).padStart(2, '0')}`;

export { sheetCellId };
