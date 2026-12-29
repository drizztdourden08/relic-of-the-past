/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { WORK_CELLS } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';
import { walkedCells } from './walked-cells';

const withOpenWork = (field: WalkField, leg: PathLeg): PathLeg => {
  const beyond = leg.workAt === null ? undefined : leg.cells[leg.workAt + WORK_CELLS];
  return beyond && walkedCells(field)(beyond) ? { ...leg, workAt: null } : leg;
};

export { withOpenWork };
