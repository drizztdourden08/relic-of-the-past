/* @layer bridge-wasm @kind logic */
import { getRoomDoors } from '../../simulator/interactables';
import { OPPOSITE } from '../../simulator/room-doorways';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { beyondDoor } from './beyond-door';
import { doorFront } from './door-front';
import { isOuterDoor } from './is-outer-door';

const facingDoor = (door: SimDoor): SimDoor | null => {
  if (!isOuterDoor(door)) return null;
  const { side, along } = doorFront(door);
  const beyond = beyondDoor(door);
  const facing = beyond === null ? undefined : getRoomDoors(beyond).find((other) => {
    const front = doorFront(other);
    return isOuterDoor(other) && front.side === OPPOSITE[side] && front.along === along;
  });
  return facing ?? null;
};

export { facingDoor };
