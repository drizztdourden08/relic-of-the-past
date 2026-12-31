/* @layer bridge-wasm @kind logic */
import { shopSlotLocationOf } from '../../world/shops/shop-slots';
import { riddleOfLocation } from '../../world/gba';
import { MINIGAME_PLACE_BY_LOCATION } from '../../world/minigames/places';
import { KEY_DROP_LOCATIONS } from '../../world/scope-tables';
import { checkIdOfLocation } from '../../world/location-record';
import { locationDisplayName } from '../../world/display-names/location-display-name';
import { minigameFactsOf } from './minigame-facts-of';
import { pondFactsOf } from './pond-facts-of';
import { virtualCheckIdOf } from './virtual-check-id-of';
import { virtualScreenOf } from './virtual-screen-of';
import { virtualChecksCache } from './virtual-checks-cache';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';
import type { CheckRecord, ItemId } from '@rotp/game-data';

const vanillaItemIdsOf = (location: LocationKey): ItemId[] => {
  const itemId = shopSlotLocationOf(location)?.slot.vanillaItem ?? KEY_DROP_LOCATIONS.get(location);
  return itemId === undefined ? [] : [itemId];
};

const virtualKindOf = (location: LocationKey): CheckRecord['kind'] => {
  if (shopSlotLocationOf(location) !== undefined) return 'shop-slot';
  if (riddleOfLocation(location) !== undefined) return 'npc';
  const game = MINIGAME_PLACE_BY_LOCATION.get(location)?.game.id;
  if (game === undefined) return 'pond-slot';
  return game === 'digging' ? 'dig' : 'chest';
};

const virtualChecksOf = (placement: Placement): CheckRecord[] => {
  const cached = virtualChecksCache.entry;
  if (cached?.placement === placement) return cached.records;
  const records: CheckRecord[] = [];
  for (const where of Object.keys(placement.locations)) {
    const location = where as LocationKey;
    if (checkIdOfLocation(location) !== undefined) continue;
    const screenId = virtualScreenOf(location);
    records.push({
      id: virtualCheckIdOf(location),
      gameId: {},
      kind: virtualKindOf(location),
      screenId,
      name: locationDisplayName(location),
      vanillaItemIds: vanillaItemIdsOf(location),
      isGuaranteedReward: true,
      ...pondFactsOf(location),
      ...minigameFactsOf(location),
    });
  }
  virtualChecksCache.entry = { placement, records };
  return records;
};

export { virtualChecksOf };
