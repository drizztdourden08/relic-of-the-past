/* @layer shared-game @kind logic */
import { modeOfDungeonItem } from '../../world/dungeon-items/dungeon-item-modes';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { ItemKey } from '../../world/item-ids';

const nonLocalItemsOf = (fillWorld: FillWorld, poolItems: readonly ItemKey[]): string[] =>
  [...new Set(poolItems)].filter((item) => modeOfDungeonItem(fillWorld.dungeonItems, item) === 'different_world').sort();

export { nonLocalItemsOf };
