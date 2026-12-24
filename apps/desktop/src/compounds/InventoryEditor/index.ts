/* @layer renderer-components @kind barrel */
export { InventoryEditor } from './InventoryEditor';
export { isRemoval } from './behavior/is-removal';
export { isSlotOwned } from './behavior/is-slot-owned';
export { slotValueOf } from './behavior/slot-value-of';
export { specBySlot } from './behavior/spec-by-slot';
export type {
  GearKey, HintKind, InventoryView, OpenSlot, ProgressKind, SlotHint, SlotName, SlotPlace, SlotSpec, SlotWrite, TierOption,
} from './InventoryEditor.type';
