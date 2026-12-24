/* @layer bridge-wasm @kind logic */
import { itemAt } from '../../checked-access';
import { inventoryStateOf } from './inventory-state-of';
import { INVENTORY_BYTE_ORDER } from './inventory.constants';
import type { InventoryBytes, RawInventoryState } from './inventory.type';

const parseInventoryBuffer = (heapU8: Uint8Array, ptr: number): RawInventoryState => inventoryStateOf(
  Object.fromEntries(INVENTORY_BYTE_ORDER.map((name, index) => [name, itemAt(heapU8, ptr + index)])) as InventoryBytes,
);

export { parseInventoryBuffer };
