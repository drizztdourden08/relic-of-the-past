/* @layer shared-game @kind logic */
import { createCollectionState } from '../world/collection-state';
import { locationKeyOfCheck } from '../world/location-record';
import { fullKeyRing } from '../world/small-keys';
import type { CheckId } from '@rotp/game-data';
import type { CollectionState } from '../world/collection-state';
import type { NormalPlayWorld } from './normal-placement.type';

const stateAfterPlay = ({ world, contents }: NormalPlayWorld, played: readonly CheckId[]): CollectionState => {
  const state = createCollectionState(world);
  for (const smallKey of fullKeyRing()) state.collect(smallKey);
  for (const id of played) {
    const found = world.eventsByKey.has(id) ? id : contents[locationKeyOfCheck(id)];
    if (found !== undefined) state.collect(found);
  }
  return state;
};

export { stateAfterPlay };
