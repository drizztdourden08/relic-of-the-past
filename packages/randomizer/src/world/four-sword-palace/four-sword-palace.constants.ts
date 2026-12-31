/* @layer shared-game @kind constants */
import type { DungeonId, ItemId } from '@rotp/game-data';
import type { LocationKey } from '../location-key.type';

const FOUR_SWORD_PALACE_KEY = 'four_sword_palace';

const PALACE_ENTRY_PRICE = 200;

const HERO_ENTRY_PRICE = 20;

const PALACE_SWORDS: readonly ItemId[] = ['item-180', 'item-181', 'item-182', 'item-183'];

const PALACE_LOCATION = {
  arrghusPedestal: 'check-659',
  helmasaurPedestal: 'check-660',
  mothulaPedestal: 'check-661',
  blindPedestal: 'check-662',
  darkLinks: 'check-663',
  mapChest: 'check-664',
  compassChest: 'check-665',
} as const satisfies Record<string, LocationKey>;

const PALACE_DUNGEON: DungeonId = 'dungeon-014';

const PALACE_LOCATIONS: ReadonlySet<LocationKey> = new Set(Object.values(PALACE_LOCATION));

export {
  FOUR_SWORD_PALACE_KEY, HERO_ENTRY_PRICE, PALACE_DUNGEON, PALACE_ENTRY_PRICE, PALACE_LOCATION, PALACE_LOCATIONS, PALACE_SWORDS,
};
