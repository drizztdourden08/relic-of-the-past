/* @layer renderer-components @kind logic */
import { fieldAtOffset, fieldChange, fieldsAtOffset, slotOffset } from '@rotp/game-core';
import type { ChangeRequest } from '@rotp/game-core';
import type { SlotWrite } from '@app/compounds/InventoryEditor';
import { PROGRESS_SLOT } from '@app/views/CheatsWidget/sub-components/ItemsTab';

const byteChange = (block: Uint8Array, slot: number, value: number): ChangeRequest | null => {
  const offset = slotOffset(slot);
  const field = offset === null ? null : fieldAtOffset(offset);
  return field === null ? null : fieldChange(block, field, value);
};

const bitChange = (block: Uint8Array, slot: number, value: number): ChangeRequest | null => {
  const offset = slotOffset(slot);
  if (offset === null) return null;
  const moved = (block[offset] ?? 0) ^ value;
  const field = fieldsAtOffset(offset).find((entry) => entry.kind === 'flag' && ((entry.mask ?? 0) & moved) !== 0);
  return field === undefined ? null : fieldChange(block, field, (value & (field.mask ?? 0)) === 0 ? 0 : 1);
};

const slotWriteToChange = (write: SlotWrite, block: Uint8Array): ChangeRequest | null => {
  if (write.op === 'dungeon') return null;
  if (write.op !== 'progress') return byteChange(block, write.slot, write.value);
  const slot = PROGRESS_SLOT[write.kind];
  return write.kind === 'heartPieces' ? byteChange(block, slot, write.value) : bitChange(block, slot, write.value);
};

export { slotWriteToChange };
