/* @layer shared-game @kind logic */
import { scopeLockedKeyCounts } from '../scope-locked-key-counts';
import { lockedDropCounts } from './locked-drop-counts';
import { removeCounted } from './remove-counted';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';
import type { WorldDungeon } from '../../region.type';

const dungeonItemsOf = (
  dungeon: WorldDungeon, lockedDrops: ReadonlySet<LocationKey>, lockedScopeLocations: ReadonlySet<LocationKey>,
): ItemKey[] => {
  const smallKeys: ItemKey[] = dungeon.smallKey === null ? [] : [dungeon.smallKey];
  const items: ItemKey[] = smallKeys.flatMap((key) => Array<ItemKey>(dungeon.smallKeyCount).fill(key));
  if (dungeon.bigKey !== null) items.push(dungeon.bigKey);
  if (dungeon.map !== null) items.push(dungeon.map);
  if (dungeon.compass !== null) items.push(dungeon.compass);
  removeCounted(items, lockedDropCounts(dungeon, lockedDrops), 'drop table');
  removeCounted(items, scopeLockedKeyCounts(smallKeys, lockedScopeLocations), 'npc-scope table');
  return items;
};

export { dungeonItemsOf };
