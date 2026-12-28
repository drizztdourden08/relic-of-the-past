/* @layer bridge-wasm @kind logic */
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorFront } from './door-front';
import { OUTER_BAND_FAR, OUTER_BAND_NEAR } from '../hand-play.constants';

const isOuterDoor = (door: SimDoor): boolean => {
  const { depth, side } = doorFront(door);
  if (door.cellLock) return false;
  return side === 'north' || side === 'west' ? depth < OUTER_BAND_NEAR : depth >= OUTER_BAND_FAR;
};

export { isOuterDoor };
