/* @layer bridge-wasm @kind logic */
import { INVENTORY_OFFSETS } from '../offline-inventory.constants';
import { INVENTORY_SLOT } from './inventory-slot.constants';

const inventoryOffset = (slot: keyof typeof INVENTORY_SLOT): number => INVENTORY_OFFSETS[INVENTORY_SLOT[slot]] ?? 0;

export { inventoryOffset };
