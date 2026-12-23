/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { DOOR_ORIGINS, DOOR_RING, DOOR_STATES } from './hand-play.constants';
import type { HandExitState } from './hand-play.type';

const facesSide = (door: SimDoor, crossing: ScreenCrossing): boolean =>
  !crossing.side || !DOOR_ORIGINS.includes(crossing.origin) || crossing.side.startsWith(door.direction);

const isNear = (door: SimDoor, crossing: ScreenCrossing): boolean =>
  door.tiles.some((tile) =>
    Math.abs(tile.row - crossing.tile.row) <= DOOR_RING && Math.abs(tile.col - crossing.tile.col) <= DOOR_RING);

const doorOf = (crossing: ScreenCrossing, doors: readonly SimDoor[]): SimDoor | undefined =>
  (DOOR_ORIGINS.includes(crossing.origin)
    ? doors.find((door) => isNear(door, crossing) && facesSide(door, crossing))
    : undefined);

const exitState = (crossing: ScreenCrossing, doors: readonly SimDoor[], usable: boolean): HandExitState => {
  const door = doorOf(crossing, doors);
  if (door && !door.opened && door.kind !== 'normal') return DOOR_STATES[door.kind];
  if (crossing.available && usable) return 'open';
  return crossing.requirements.length > 0 ? 'needs-item' : 'blocked';
};

export { exitState };
