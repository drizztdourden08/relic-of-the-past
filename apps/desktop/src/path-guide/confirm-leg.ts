/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { DOOR_CELLS, WORK_CELLS } from './path-guide.constants';
import { leadsOut } from './leads-out';
import type { IsWalked, PathLeg } from './path-guide.type';
import { walkedCells } from './walked-cells';

const withOpenWork = (field: WalkField, leg: PathLeg, isWalked: IsWalked): PathLeg => {
  const { cells, workAt } = leg;
  if (workAt === null) return leg;
  const beyond = cells[workAt + WORK_CELLS];
  const isOpen = beyond ? isWalked(beyond) : leadsOut(field, leg);
  return isOpen ? { ...leg, workAt: null, free: cells.length } : leg;
};

const cutAtDoor = (leg: PathLeg, reached: number): PathLeg => ({
  ...leg,
  cells: leg.cells.slice(0, reached),
  free: reached,
  hiddenAt: leg.hiddenAt === null ? null : Math.min(leg.hiddenAt, reached),
  workAt: leg.workAt === null ? null : reached,
});

const confirmLeg = (field: WalkField, found: PathLeg): PathLeg | null => {
  const isWalked = walkedCells(field);
  const leg = withOpenWork(field, found, isWalked);
  const asked = leg.cells.slice(0, leg.free);
  if (asked.length === 0) return leg.cells.length > 0 ? leg : null;
  const reached = asked.reduce((last, spot, index) => (isWalked(spot) ? index + 1 : last), 0);
  if (reached === asked.length) return leg;
  const isInDoor = leg.atDoor && asked.length === leg.cells.length && asked.length - reached <= DOOR_CELLS;
  return isInDoor && reached > 0 ? cutAtDoor(leg, reached) : null;
};

export { confirmLeg };
