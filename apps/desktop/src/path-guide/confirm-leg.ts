/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { DOOR_CELLS } from './path-guide.constants';
import type { IsWalked, PathLeg } from './path-guide.type';
import type { PathRoom } from './path-room.type';
import { shutBy } from './shut-by';
import { stopAtPegs } from './stop-at-pegs';
import { walkedCells } from './walked-cells';
import { withOpenWork } from './with-open-work';

const cutAtDoor = (leg: PathLeg, reached: number): PathLeg => ({
  ...leg,
  cells: leg.cells.slice(0, reached),
  free: reached,
  hiddenAt: leg.hiddenAt === null ? null : Math.min(leg.hiddenAt, reached),
  workAt: leg.workAt === null ? null : reached,
});

const walkedLeg = (leg: PathLeg, isWalked: IsWalked): PathLeg | null => {
  const asked = leg.cells.slice(0, leg.free);
  if (asked.length === 0) return leg.cells.length > 0 ? leg : null;
  const reached = asked.reduce((last, spot, index) => (isWalked(spot) ? index + 1 : last), 0);
  if (reached === asked.length) return leg;
  const isInDoor = leg.atDoor && asked.length === leg.cells.length && asked.length - reached <= DOOR_CELLS;
  return isInDoor && reached > 0 ? cutAtDoor(leg, reached) : null;
};

const confirmLeg = (field: WalkField, found: PathLeg, room: PathRoom | null): PathLeg | null => {
  const isWalked = walkedCells(field);
  const open = withOpenWork(field, found, isWalked);
  const leg = walkedLeg(open, isWalked) ?? stopAtPegs(open, isWalked, room);
  return leg && { ...leg, shut: shutBy(leg, room) };
};

export { confirmLeg };
