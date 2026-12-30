/* @layer renderer-lib @kind logic */
import type { CheckSpot } from '@rotp/randomizer';
import { CELL_PX, FLOOR_CELLS, ROW_CELLS, SIDES } from './cells-beside.constants';

const isInRoom = (line: number): boolean => line >= 0 && line < ROW_CELLS;

const cellsBeside = ({ x, y, floor }: CheckSpot): number[] =>
  SIDES.map((side) => ({ row: Math.floor(y / CELL_PX) + side.row, col: Math.floor(x / CELL_PX) + side.col }))
    .filter(({ row, col }) => isInRoom(row) && isInRoom(col))
    .map(({ row, col }) => floor * FLOOR_CELLS + row * ROW_CELLS + col);

export { cellsBeside };
