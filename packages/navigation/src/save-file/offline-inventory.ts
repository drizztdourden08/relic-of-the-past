/* @layer bridge-wasm @kind logic */
import {
  BIG_KEY_OFFSET, BOMB_UPGRADES_OFFSET, INVENTORY_OFFSETS, SRM_MUSHROOM_BEHIND_POWDER, SRM_SHARED_SLOTS, SRM_SWORD_AT_SMITHS,
  blockOffsetOf, slotBlockOffset,
} from '@rotp/game-core';
import type { ItemId } from '@rotp/game-data';
import { inventoryToItemSet, parseInventoryBuffer } from '../tracker/inventory';
import { BOMBS_BYTE, MUSHROOM_BEHIND } from './offline-inventory.constants';

const offlineInventory = (sram: Uint8Array, slot: number): Set<ItemId> => {
  const base = slotBlockOffset(sram, slot);
  if (base === null) return new Set();
  const byteAt = (offset: number): number => sram[base + offset] ?? 0;
  const bytes = INVENTORY_OFFSETS.map(byteAt);
  const hasBombs = (bytes[BOMBS_BYTE] ?? 0) > 0 || byteAt(BOMB_UPGRADES_OFFSET) > 0 ? 1 : 0;
  const mushroomHeld = byteAt(blockOffsetOf(SRM_MUSHROOM_BEHIND_POWDER)) === MUSHROOM_BEHIND ? 1 : 0;
  bytes.push(
    byteAt(BIG_KEY_OFFSET), byteAt(BIG_KEY_OFFSET + 1), hasBombs, hasBombs,
    byteAt(blockOffsetOf(SRM_SWORD_AT_SMITHS)), mushroomHeld, byteAt(blockOffsetOf(SRM_SHARED_SLOTS)),
  );
  return inventoryToItemSet(parseInventoryBuffer(Uint8Array.from(bytes), 0));
};

export { offlineInventory };
