/* @layer shared-game @kind logic */
import { getItem } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { familyOfDungeonItem, modeOfDungeonItem } from '../../world/dungeon-items/dungeon-item-modes';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { ItemKey } from '../../world/item-ids';

const nonLocalItemsOf = ({ world, dungeonItems }: FillWorld, poolItems: readonly ItemKey[]): string[] => {
  const mustLieElsewhere = (item: ItemKey): boolean => {
    const family = familyOfDungeonItem(item);
    if (family === undefined || modeOfDungeonItem(dungeonItems, item) !== 'different_world') return false;
    const { dungeonId } = getItem(item as ItemId);
    return dungeonId === undefined || (world.options.elsewhere?.[family]?.has(dungeonId) ?? true);
  };
  return [...new Set(poolItems)].filter(mustLieElsewhere).sort();
};

export { nonLocalItemsOf };
