/* @layer bridge-wasm @kind types */
import type { INVENTORY_BYTE_ORDER } from './inventory.constants';

type InventoryByte = (typeof INVENTORY_BYTE_ORDER)[number];

type InventoryBytes = Record<InventoryByte, number>;

type MergedByte = 'bigKeysLow' | 'bigKeysHigh' | 'bombsEverHeld' | 'mushroomHeld';

interface RawInventoryState extends Omit<InventoryBytes, MergedByte> {
  bigKeys: number;
  bombsEverHeld: boolean;
  mushroomHeld: boolean;
}

export type { InventoryBytes, RawInventoryState };
