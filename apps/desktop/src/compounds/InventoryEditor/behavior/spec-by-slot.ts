/* @layer renderer-components @kind logic */
import type { SlotSpec } from '../InventoryEditor.type';

const specBySlot = (specs: SlotSpec[]): Map<number, SlotSpec> => new Map(specs.map((spec) => [spec.slot, spec]));

export { specBySlot };
