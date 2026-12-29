/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { NEAR_CELLS } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';

const keyOf = (floor: number, row: number, column: number): string => `${floor}:${row}:${column}`;

const legConfirmed = ({ nodes }: WalkField, { cells, free }: PathLeg): boolean => {
  const last = cells[free - 1];
  if (!last) return free === 0 && cells.length > 0;
  const walked = new Set(nodes.filter(({ fell }) => !fell).map(({ floor, row, col }) => keyOf(floor, row, col)));
  return NEAR_CELLS.some(([down, right]) => walked.has(keyOf(last.floor, last.row + down, last.column + right)));
};

export { legConfirmed };
