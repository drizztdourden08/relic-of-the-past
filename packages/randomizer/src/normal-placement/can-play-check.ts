/* @layer shared-game @kind logic */
import { canReachEvent } from '../world/events/event-sweep';
import { canCollectLocation } from '../world/rules/collect';
import { locationKeyOfCheck } from '../world/location-record';
import { canOpenGate } from './can-open-gate';
import type { CheckId } from '@rotp/game-data';
import type { CollectionState } from '../world/collection-state';
import type { World } from '../world/world.type';

const canPlayCheck = (world: World, state: CollectionState, id: CheckId): boolean => {
  if (world.eventsByKey.has(id)) return canReachEvent(state, id);
  const key = locationKeyOfCheck(id);
  return world.locationsByKey.has(key) ? canCollectLocation(state, key) : canOpenGate(world, state, id);
};

export { canPlayCheck };
