/* @layer bridge-wasm @kind logic */
import { BACKUP_OFFSET, SLOT_BYTES } from '../sram-slots';
import { BANK_BASE, BANK_STRIDE } from './sram-codec.constants';
import { sramImage } from './sram-image';
import type { SramSlot } from './sram-codec.type';

const eraseSlot = (sram: Uint8Array, slot: SramSlot): Uint8Array => {
  const next = sramImage(sram);
  const primary = slot * SLOT_BYTES;
  const mirror = primary + BACKUP_OFFSET;
  const bank = BANK_BASE + slot * BANK_STRIDE;
  next.fill(0, primary, primary + SLOT_BYTES);
  next.fill(0, mirror, mirror + SLOT_BYTES);
  next.fill(0, bank, bank + BANK_STRIDE);
  return next;
};

export { eraseSlot };
