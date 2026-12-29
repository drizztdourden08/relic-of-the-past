/* @layer shared-game @kind constants */
import { ITEM } from '../world/item-ids';
import { REFERENCE_DARK_ROOM_SETTING } from '../world/dark-rooms/dark-room-lights.constants';
import { PALACE_LOCATION } from '../world/four-sword-palace';
import { VANILLA_MEDALLIONS } from '../world/item-groups';
import type { ItemId } from '@rotp/game-data';
import type { LocationKey } from '../world/location-key';
import type { DungeonItemField } from './normal-placement.type';

const ORIGINAL_MEDALLIONS = VANILLA_MEDALLIONS;

const NORMAL_SEED = 'normal';

const NORMAL_DARK_ROOMS = REFERENCE_DARK_ROOM_SETTING;

const DUNGEON_FIELD_OF_GENERIC_ITEM: ReadonlyMap<ItemId, DungeonItemField> = new Map([
  [ITEM.smallKey, 'smallKey' as const],
  [ITEM.bigKey, 'bigKey' as const],
  [ITEM.map, 'map' as const],
  [ITEM.compass, 'compass' as const],
]);

const EMPTY_IN_NORMAL_PLAY: ReadonlySet<LocationKey> = new Set([PALACE_LOCATION.darkLinks]);

export { DUNGEON_FIELD_OF_GENERIC_ITEM, EMPTY_IN_NORMAL_PLAY, NORMAL_DARK_ROOMS, NORMAL_SEED, ORIGINAL_MEDALLIONS };
