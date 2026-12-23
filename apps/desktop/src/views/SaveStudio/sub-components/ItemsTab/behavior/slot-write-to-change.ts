/* @layer renderer-components @kind logic */
import { fieldAtOffset, fieldChange, fieldsAtOffset, slotOffset } from '@rotp/game-core';
import type { NewChange } from '@rotp/game-core';
import type { SlotWrite } from '@app/compounds/InventoryEditor';
import { PROGRESS_SLOT } from '@app/views/CheatsWidget/sub-components/ItemsTab';

const byteChange = (block: Uint8Array, slot: number, value: number): NewChange | null => {
  const offset = slotOffset(slot);
  const field = offset === null ? null : fieldAtOffset(offset);
  return field === null ? null : fieldChange(block, field, value);
};

/** A pendant or crystal byte changes one bit at a time: the change is the flag field of the bit that moved. */
const bitChange = (block: Uint8Array, slot: number, value: number): NewChange | null => {
  const offset = slotOffset(slot);
  if (offset === null) return null;
  const moved = (block[offset] ?? 0) ^ value;
  const field = fieldsAtOffset(offset).find((entry) => entry.kind === 'flag' && ((entry.mask ?? 0) & moved) !== 0);
  return field === undefined ? null : fieldChange(block, field, (value & (field.mask ?? 0)) === 0 ? 0 : 1);
};

/** The draft change behind a write of the inventory editor. A file holds no current dungeon, so a dungeon write is no change. */
const slotWriteToChange = (write: SlotWrite, block: Uint8Array): NewChange | null => {
  if (write.op === 'dungeon') return null;
  if (write.op !== 'progress') return byteChange(block, write.slot, write.value);
  const slot = PROGRESS_SLOT[write.kind];
  return write.kind === 'heartPieces' ? byteChange(block, slot, write.value) : bitChange(block, slot, write.value);
};

export { slotWriteToChange };
