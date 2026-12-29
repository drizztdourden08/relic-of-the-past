/* @layer bridge-wasm @kind logic */
import type { MinigameItemArm } from '@rotp/game-core';
import type { LocationKey } from '../../world/location-key';
import { presentPlacesOf } from '../../world/minigames/places';
import type { MinigameSettings } from '../../world/minigames/settings';
import { minigameItemKeysOf } from '../minigame-item-keys';
import type { PhysicalPlan } from '../physical-plan.type';
import { HEART_PIECE } from './minigame-session.constants';

interface MinigameItemContext {
  messageIdOf: (location: LocationKey) => number;
  fireIdOf: (location: LocationKey) => number;
}

/** Every item a game can hand over. A place the seed leaves alone holds its heart piece. */
const minigameItemArmsOf = (settings: MinigameSettings, { entries }: PhysicalPlan, { messageIdOf, fireIdOf }: MinigameItemContext): MinigameItemArm[] => {
  const keys = minigameItemKeysOf(settings);
  const byLocation = new Map(entries.map((entry) => [entry.location, entry]));
  return presentPlacesOf(settings).flatMap((location) => {
    const key = keys.get(location);
    if (key === undefined) return [];
    const newItem = byLocation.get(location)?.scriptedOverride?.targetLocalId;
    if (newItem === undefined) return [{ ...key, newItem: HEART_PIECE, messageId: -1, fireId: -1 }];
    return [{ ...key, newItem, messageId: messageIdOf(location), fireId: fireIdOf(location) }];
  });
};

export { minigameItemArmsOf };
export type { MinigameItemContext };
