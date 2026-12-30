/* @layer shared-game @kind logic */
import { ITEM } from '../../world/item-ids';
import { modeOfDungeonItem } from '../../world/dungeon-items/dungeon-item-modes';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { ItemKey } from '../../world/item-ids';

const localItemsOf = ({ world, dungeonItems }: FillWorld, poolItems: readonly ItemKey[]): string[] => {
  const staysHome = (item: ItemKey): boolean => (item === ITEM.triforcePiece
    ? world.options.goalPieces?.staysHome === true : modeOfDungeonItem(dungeonItems, item) === 'own_world');
  return [...new Set(poolItems)].filter(staysHome).sort();
};

export { localItemsOf };
