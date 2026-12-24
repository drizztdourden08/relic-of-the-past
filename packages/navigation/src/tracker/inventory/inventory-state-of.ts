/* @layer bridge-wasm @kind logic */
import { BYTE_BITS } from './inventory.constants';
import type { InventoryBytes, RawInventoryState } from './inventory.type';

const inventoryStateOf = ({ bigKeysLow, bigKeysHigh, bombsEverHeld, mushroomHeld, ...bytes }: InventoryBytes): RawInventoryState => ({
  ...bytes,
  bigKeys: bigKeysLow | (bigKeysHigh << BYTE_BITS),
  bombsEverHeld: bombsEverHeld !== 0,
  mushroomHeld: mushroomHeld !== 0,
});

export { inventoryStateOf };
