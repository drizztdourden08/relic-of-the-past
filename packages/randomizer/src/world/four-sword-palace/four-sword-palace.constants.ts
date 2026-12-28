/* @layer shared-game @kind constants */
import type { ItemId, RegionId } from '@rotp/game-data';
import type { LocationKey } from '../location-key.type';

const FOUR_SWORD_PALACE_KEY = 'four_sword_palace';

const PALACE_ENTRY_PRICE = 200;

const PALACE_REGION = {
  entrance: 'region-240',
  waterWing: 'region-241',
  eastDarkWing: 'region-242',
  westDarkWing: 'region-243',
  northWing: 'region-244',
  sanctum: 'region-245',
} as const satisfies Record<string, RegionId>;

const PALACE_REGIONS: ReadonlySet<RegionId> = new Set(Object.values(PALACE_REGION));

const PALACE_SWORDS: readonly ItemId[] = ['item-180', 'item-181', 'item-182', 'item-183'];

const PALACE_LOCATION = {
  arrghusPedestal: 'check-659',
  helmasaurPedestal: 'check-660',
  mothulaPedestal: 'check-661',
  blindPedestal: 'check-662',
  darkLinks: 'check-663',
} as const satisfies Record<string, LocationKey>;

const PALACE_LOCATIONS: ReadonlySet<LocationKey> = new Set(Object.values(PALACE_LOCATION));

export {
  FOUR_SWORD_PALACE_KEY, PALACE_ENTRY_PRICE, PALACE_LOCATION, PALACE_LOCATIONS, PALACE_REGION, PALACE_REGIONS,
  PALACE_SWORDS,
};
