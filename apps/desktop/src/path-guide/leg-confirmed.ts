/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import type { PathLeg } from './path-guide.type';
import { walkedCells } from './walked-cells';

const legConfirmed = (field: WalkField, { cells, free }: PathLeg): boolean => {
  const last = cells[free - 1];
  return last ? walkedCells(field)(last) : free === 0 && cells.length > 0;
};

export { legConfirmed };
