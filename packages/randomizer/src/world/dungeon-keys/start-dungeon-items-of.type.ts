/* @layer shared-game @kind types */
import type { DungeonItemSetting } from '../dungeon-items/dungeon-item.type';
import type { ItemKey } from '../item-ids';
import type { LocationKey } from '../location-key';
import type { DungeonKeySetting } from './dungeon-keys.type';

interface StartDungeonItemsInput {
  given: readonly ItemKey[] | undefined;
  lockedDrops: ReadonlySet<LocationKey>;
  lockedScope: ReadonlySet<LocationKey>;
  dungeonItems: DungeonItemSetting;
  dungeonKeys: DungeonKeySetting;
  fourSwordPalace: boolean | undefined;
}

export type { StartDungeonItemsInput };
