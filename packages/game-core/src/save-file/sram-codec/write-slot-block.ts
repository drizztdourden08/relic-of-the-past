/* @layer bridge-wasm @kind logic */
import { BACKUP_OFFSET, SLOT_BYTES } from '../sram-slots';
import { fixBlockChecksum } from './fix-block-checksum';
import { sramImage } from './sram-image';
import type { SramSlot } from './sram-codec.type';

const writeSlotBlock = (sram: Uint8Array, slot: SramSlot, block: Uint8Array): Uint8Array => {
  const next = sramImage(sram);
  const sealed = new Uint8Array(SLOT_BYTES);
  sealed.set(block.subarray(0, SLOT_BYTES));
  fixBlockChecksum(sealed);
  next.set(sealed, slot * SLOT_BYTES);
  next.set(sealed, slot * SLOT_BYTES + BACKUP_OFFSET);
  return next;
};

export { writeSlotBlock };
