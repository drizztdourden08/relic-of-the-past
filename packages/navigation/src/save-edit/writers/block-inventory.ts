/* @layer bridge-wasm @kind logic */
import { INVENTORY_SLOT, SRM_SHARED_SLOTS, SRM_SWORD_AT_SMITHS, blockOffsetOf, inventoryOffset } from '@rotp/game-core';
import type { ItemId } from '@rotp/game-data';
import { inventoryStateOf, inventoryToItemSet } from '../../tracker/inventory';
import { mushroomHeldIn } from './mushroom-held-in';
import { BIG_KEYS_OFFSET, HELD_BOMB_CAPACITY } from './writers.constants';
import type { SavedSlotBytes } from './write-plan.type';

const savedSlots = (at: (offset: number) => number): SavedSlotBytes => {
  const names = Object.keys(INVENTORY_SLOT) as (keyof typeof INVENTORY_SLOT)[];
  return Object.fromEntries(names.map((name) => [name, at(inventoryOffset(name))])) as SavedSlotBytes;
};

const blockInventory = (block: Uint8Array): Set<ItemId> => {
  const at = (offset: number): number => block[offset] ?? 0;
  const slots = savedSlots(at);
  const holdsBombs = slots.bombs > 0;
  return inventoryToItemSet(inventoryStateOf({
    ...slots,
    bigKeysLow: at(BIG_KEYS_OFFSET),
    bigKeysHigh: at(BIG_KEYS_OFFSET + 1),
    bombCapacity: holdsBombs ? HELD_BOMB_CAPACITY : 0,
    bombsEverHeld: Number(holdsBombs),
    swordAtSmiths: at(blockOffsetOf(SRM_SWORD_AT_SMITHS)),
    mushroomHeld: Number(mushroomHeldIn(block)),
    sharedSlots: at(blockOffsetOf(SRM_SHARED_SLOTS)),
  }));
};

export { blockInventory };
