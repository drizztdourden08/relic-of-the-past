/* @layer shared-game @kind types */
import type { DungeonItemSetting } from '../dungeon-items/dungeon-item.type';
import type { LocationKey } from '../location-key';
import type { DungeonKeySetting } from './dungeon-keys.type';

interface StartDungeonItemsInput {
  keyDropShuffle: boolean;
  lockedScope: ReadonlySet<LocationKey>;
  dungeonItems: DungeonItemSetting;
  dungeonKeys: DungeonKeySetting;
}

export type { StartDungeonItemsInput };
