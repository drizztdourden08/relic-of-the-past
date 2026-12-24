/* @layer bridge-wasm @kind logic */
import { SLOT_BYTES, slotBlockOffset } from '../sram-slots';
import type { SramSlot } from './sram-codec.type';

const readSlotBlock = (sram: Uint8Array, slot: SramSlot): Uint8Array | null => {
  const offset = slotBlockOffset(sram, slot);
  return offset === null ? null : sram.slice(offset, offset + SLOT_BYTES);
};

export { readSlotBlock };
