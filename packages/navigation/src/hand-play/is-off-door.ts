/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorFront } from './door-front';
import { DOOR_RING, DOOR_SPAN, DOORWAY_ORIGIN } from './hand-play.constants';

const isOffDoor = ({ origin, tile }: ScreenCrossing, door: SimDoor): boolean => {
  const { axis, along, depth } = doorFront(door);
  if (tile[axis] < along || tile[axis] >= along + DOOR_SPAN) return true;
  return origin === DOORWAY_ORIGIN && Math.abs((axis === 'col' ? tile.row : tile.col) - depth) > DOOR_RING;
};

export { isOffDoor };
