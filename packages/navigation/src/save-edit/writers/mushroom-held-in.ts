/* @layer bridge-wasm @kind logic */
import { SRM_MUSHROOM_BEHIND_POWDER, blockOffsetOf, inventoryOffset } from '@rotp/game-core';
import { MUSHROOM_IN_SLOT, POWDER_IN_SLOT } from './writers.constants';

const mushroomHeldIn = (block: Uint8Array): boolean => {
  const slot = block[inventoryOffset('mushroom')] ?? 0;
  const behindPowder = (block[blockOffsetOf(SRM_MUSHROOM_BEHIND_POWDER)] ?? 0) !== 0;
  return slot === MUSHROOM_IN_SLOT || (slot === POWDER_IN_SLOT && behindPowder);
};

export { mushroomHeldIn };
