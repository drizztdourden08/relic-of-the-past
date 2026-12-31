/* @layer shared-game @kind logic */
import { heldGifts } from './held-gifts';
import type { CollectionState } from '../world/collection-state';

const primeHeldGifts = (state: CollectionState, held: readonly string[]): void => {
  const inHand = new Set(held);
  for (const item of heldGifts.read(held)) {
    if (!inHand.has(item)) state.collect(item);
  }
};

export { primeHeldGifts };
