/* @layer bridge-wasm @kind logic */
import type { MinigameItemArm } from '@rotp/game-core';
import { presentPlacesOf } from '../../world/minigames/places';
import type { MinigameSettings } from '../../world/minigames/settings';
import { minigameItemKeysOf } from '../minigame-item-keys';
import type { PhysicalPlan } from '../physical-plan.type';
import type { MinigameItemContext } from './minigame-session.type';
import { HEART_PIECE } from './minigame-session.constants';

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
