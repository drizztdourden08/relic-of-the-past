/* @layer renderer-components @kind logic */
import { ALWAYS_WORN } from '../InventoryEditor.constants';
import type { SlotSpec } from '../InventoryEditor.type';

const isSlotOwned = (spec: SlotSpec, value: number): boolean => value > 0 || spec.gear === ALWAYS_WORN;

export { isSlotOwned };
