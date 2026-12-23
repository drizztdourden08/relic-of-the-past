/* @layer renderer-components @kind logic */
import { BOTTLE_SLOT_INDEX } from '../InventoryEditor.constants';

const shownValueOf = (slot: number, value: number, bottles: readonly number[]): number =>
  (slot === BOTTLE_SLOT_INDEX ? (bottles[value - 1] ?? 0) : value);

export { shownValueOf };
