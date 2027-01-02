/* @layer renderer-lib @kind logic */
import type { IsWalked, PathLeg } from './path-guide.type';
import type { PathRoom } from './path-room.type';
import { standsRaised } from './stands-raised';

const stopAtPegs = (leg: PathLeg, isWalked: IsWalked, room: PathRoom | null): PathLeg | null => {
  const at = leg.cells.slice(0, leg.free).findIndex((spot) => !isWalked(spot));
  if (!room || at <= 0 || !leg.cells.slice(at - 1, at + 2).some((spot) => standsRaised(room, spot))) return null;
  return { ...leg, free: at, workAt: at, hasWork: true, lock: null, isRoomDoor: false };
};

export { stopAtPegs };
