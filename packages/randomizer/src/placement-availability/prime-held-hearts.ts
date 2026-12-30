/* @layer shared-game @kind logic */
import { ITEM } from '../world/item-ids';
import { hasHearts } from '../world/state-helpers';
import { heldHearts } from './held-hearts';
import type { CollectionState } from '../world/collection-state';

const primeHeldHearts = (state: CollectionState, held: Iterable<string>): void => {
  const hearts = heldHearts.read(held);
  for (let given = 0; given < hearts && !hasHearts(state, hearts); given += 1) state.collect(ITEM.bossHeartContainer);
};

export { primeHeldHearts };
