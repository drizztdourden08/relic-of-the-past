/* @layer bridge-wasm @kind logic */
import { BACKUP_OFFSET, SLOT_BYTES } from '../sram-slots';
import type { SramSlot } from './sram-codec.type';

const mirrorMatches = (sram: Uint8Array, slot: SramSlot): boolean => {
  const primary = slot * SLOT_BYTES;
  for (let i = 0; i < SLOT_BYTES; i += 1) {
    if ((sram[primary + i] ?? 0) !== (sram[primary + BACKUP_OFFSET + i] ?? 0)) return false;
  }
  return true;
};

export { mirrorMatches };
