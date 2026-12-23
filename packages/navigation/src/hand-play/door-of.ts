/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorFront } from './door-front';
import type { DoorFront } from './door-front.type';
import { DOOR_DEPTH, DOOR_ORIGINS, DOOR_SPAN, DOORWAY_ORIGIN } from './hand-play.constants';
import { isOuterDoor } from './is-outer-door';

const doorwayPos = (id: string): number => Number(id.split(':')[2]);

const fitsDoor = ({ tile, span }: ScreenCrossing, { axis, along, depth }: DoorFront): boolean => {
  const gap = Math.abs((axis === 'col' ? tile.row : tile.col) - depth);
  const from = span?.from ?? tile[axis];
  const to = span?.to ?? from;
  return gap <= DOOR_DEPTH && from >= along && to < along + DOOR_SPAN;
};

const isDoorOf = (crossing: ScreenCrossing, door: SimDoor): boolean => {
  const front = doorFront(door);
  if (door.cellLock || front.side !== crossing.side) return false;
  if (crossing.origin !== DOORWAY_ORIGIN) return fitsDoor(crossing, front);
  return isOuterDoor(door) && doorwayPos(crossing.id) === front.along;
};

const doorOf = (crossing: ScreenCrossing, doors: readonly SimDoor[]): SimDoor | undefined =>
  (DOOR_ORIGINS.includes(crossing.origin) ? doors.find((door) => isDoorOf(crossing, door)) : undefined);

export { doorOf };
