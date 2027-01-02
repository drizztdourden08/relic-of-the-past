/* @layer renderer-lib @kind logic */
import type { WalkField } from '@rotp/game-core';
import { leadsOut } from './leads-out';
import { WORK_CELLS } from './path-guide.constants';
import type { IsWalked, PathLeg } from './path-guide.type';

const isOpened = (field: WalkField, leg: PathLeg, at: number, isWalked: IsWalked): boolean => {
  const beyond = leg.cells[at + WORK_CELLS];
  return beyond ? isWalked(beyond) : leadsOut(field, leg);
};

const withOpenWork = (field: WalkField, leg: PathLeg, isWalked: IsWalked): PathLeg => {
  const { cells, workAt, works, stops } = leg;
  if (workAt === null || !isOpened(field, leg, workAt, isWalked)) return leg;
  const next = works.find(({ at }) => at > workAt + WORK_CELLS && !isOpened(field, leg, at, isWalked));
  const free = Math.min(stops.find((at) => at > workAt + WORK_CELLS) ?? cells.length, next?.at ?? cells.length);
  return { ...leg, workAt: next?.at ?? null, isRoomDoor: next?.isRoomDoor ?? false, free };
};

export { withOpenWork };
