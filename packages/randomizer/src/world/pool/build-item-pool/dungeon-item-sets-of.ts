/* @layer shared-game @kind logic */
import { PLAIN_DUNGEON_KEYS } from '../../dungeon-keys';
import { bundledKeysOf } from './bundled-keys-of';
import { dungeonItemsOf } from './dungeon-items-of';
import { partitionDungeonItems } from './partition-dungeon-items';
import { skeletonKeysOf } from './skeleton-keys-of';
import { withoutStarted } from './without-started';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';
import type { World } from '../../world.type';
import type { DungeonItemSetting } from '../../dungeon-items/dungeon-item.type';
import type { DungeonItemSets } from '../pool.type';

const dungeonItemSetsOf = (
  world: World, lockedScope: ReadonlySet<LocationKey>, setting: DungeonItemSetting,
): DungeonItemSets => {
  const { dungeonKeys = PLAIN_DUNGEON_KEYS, startItems = [], keyDropShuffle } = world.options;
  const started = [...startItems];
  let dropped = 0;
  const dungeonItems = new Map<string, readonly ItemKey[]>();
  const escaped: ItemKey[] = [];
  for (const dungeon of world.dungeons.values()) {
    const every = dungeonItemsOf(dungeon, keyDropShuffle, lockedScope);
    const items = bundledKeysOf(withoutStarted(every, started), dungeon, dungeonKeys);
    dropped += every.length - items.length;
    dungeonItems.set(dungeon.name, partitionDungeonItems(items, setting, escaped));
  }
  escaped.push(...skeletonKeysOf(dungeonKeys));
  return { dungeonItems, escaped, freed: dropped - skeletonKeysOf(dungeonKeys).length };
};

export { dungeonItemSetsOf };
