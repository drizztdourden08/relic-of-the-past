/* @layer shared-game @kind logic */
import { modeOfDungeonItem } from '../../world/dungeon-items/dungeon-item-modes';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { ItemKey } from '../../world/item-ids';

/** The pooled items that may not leave this player's own world in a multiworld. */
const localItemsOf = (fillWorld: FillWorld, poolItems: readonly ItemKey[]): string[] =>
  [...new Set(poolItems)].filter((item) => modeOfDungeonItem(fillWorld.dungeonItems, item) === 'own_world').sort();

export { localItemsOf };
