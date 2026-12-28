/* @layer bridge-wasm @kind logic */
import { getCurrentInventory } from '@rotp/navigation';
import { MUSHROOM_ITEM } from './acquired-items.constants';

const isMushroomHeld = (): boolean => getCurrentInventory().has(MUSHROOM_ITEM);

export { isMushroomHeld };
