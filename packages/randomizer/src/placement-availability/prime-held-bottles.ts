/* @layer shared-game @kind logic */
import { BOTTLE_ITEMS } from '../world/item-groups';
import { ITEM } from '../world/item-ids';
import { heldBottles } from './held-bottles';
import type { CollectionState } from '../world/collection-state';

const primeHeldBottles = (state: CollectionState, held: Iterable<string>): void => {
  const bottles = heldBottles.read(held);
  if (bottles === null) return;
  for (const item of BOTTLE_ITEMS) while (state.count(item) > 0) state.remove(item);
  for (let given = 0; given < bottles; given += 1) state.collect(ITEM.bottle);
};

export { primeHeldBottles };
