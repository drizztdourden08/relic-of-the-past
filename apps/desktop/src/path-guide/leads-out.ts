/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { NEAR_CELLS, OUTWARD } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';

const leadsOut = ({ nodes }: WalkField, { cells, walk, atDoor }: PathLeg): boolean => {
  const last = cells.at(-1);
  if (!atDoor || !last || walk === null) return false;
  const isNear = (row: number, column: number): boolean =>
    NEAR_CELLS.some(([down, right]) => row === last.row + down && column === last.column + right);
  return nodes.some(({ floor, row, col, edges, fell }) =>
    !fell && floor === last.floor && isNear(row, col) && OUTWARD.has(edges[walk]?.kind ?? 'none'));
};

export { leadsOut };
