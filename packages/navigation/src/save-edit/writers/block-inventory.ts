/* @layer bridge-wasm @kind logic */
import { INVENTORY_OFFSETS, blockOffsetOf } from '@rotp/game-core';
import type { ItemId } from '@rotp/game-data';
import { inventoryToItemSet, parseInventoryBuffer } from '../../tracker/inventory';
import { BIG_KEYS_OFFSET, BOMBS_OFFSET, HELD_BOMB_CAPACITY, SWORD_AT_SMITHS_ADDRESS } from './writers.constants';

/**
 * The items a save block holds, in the shape the running game reports them. The block has
 * no bomb capacity in bombs and no "bombs were held" fact, so bombs count as held when the
 * file carries any.
 */
const blockInventory = (block: Uint8Array): Set<ItemId> => {
  const at = (offset: number): number => block[offset] ?? 0;
  const held = at(BOMBS_OFFSET) > 0;
  const buffer = Uint8Array.from([
    ...INVENTORY_OFFSETS.map(at),
    at(BIG_KEYS_OFFSET), at(BIG_KEYS_OFFSET + 1),
    held ? HELD_BOMB_CAPACITY : 0, held ? 1 : 0,
    at(blockOffsetOf(SWORD_AT_SMITHS_ADDRESS)),
  ]);
  return inventoryToItemSet(parseInventoryBuffer(buffer, 0));
};

export { blockInventory };
