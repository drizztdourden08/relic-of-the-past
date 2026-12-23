/* @layer renderer-components @kind logic */
import { fieldById, slotOffset } from '@rotp/game-core';
import type { SlotSpec } from '@app/compounds/InventoryEditor';

/** The slot that draws a field, so a jump from a warning lands on its cell; null when no cell draws it. */
const slotOfField = (specs: ReadonlyMap<number, SlotSpec>, fieldId: string | null): number | null => {
  const field = fieldId === null ? null : fieldById(fieldId);
  if (field === null) return null;
  return [...specs.keys()].find((slot) => slotOffset(slot) === field.offset) ?? null;
};

export { slotOfField };
