/* @layer shared-game @kind logic */
import { canCollectLocation } from '@drizztdourden08/brock-randomizer/world';
import type { CheckId } from '@rotp/game-data';
import { createCollectionState } from '../collection-state';
import type { CollectionState } from '../collection-state.type';
import type { LocationKey } from '../location-key';
import { stepsInReach } from './steps-in-reach';

const placesAfterStep = (state: CollectionState, first: CheckId, open: ReadonlySet<CheckId>): LocationKey[] => {
  const after = createCollectionState(state.world, state);
  for (let steps = [first]; steps.length > 0; steps = stepsInReach(after).filter((step) => !open.has(step))) {
    for (const step of steps) after.collect(step);
  }
  return [...state.world.locationsByKey.keys()].filter((key) => !canCollectLocation(state, key) && canCollectLocation(after, key));
};

export { placesAfterStep };
