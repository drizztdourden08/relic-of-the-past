/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { NEAR_CELLS } from './path-guide.constants';
import type { PathSpot } from './path-guide.type';

const keyOf = (floor: number, row: number, column: number): string => `${floor}:${row}:${column}`;

const walkedCells = ({ nodes }: WalkField): ((spot: PathSpot) => boolean) => {
  const walked = new Set(nodes.filter(({ fell }) => !fell).map(({ floor, row, col }) => keyOf(floor, row, col)));
  return ({ floor, row, column }) => NEAR_CELLS.some(([down, right]) => walked.has(keyOf(floor, row + down, column + right)));
};

export { walkedCells };
