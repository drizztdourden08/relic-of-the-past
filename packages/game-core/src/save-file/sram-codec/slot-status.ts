/* @layer bridge-wasm @kind logic */
import { BACKUP_OFFSET, SLOT_BYTES, slotBlockOffset } from '../sram-slots';
import { FILE_MARKER, MARKER_OFFSET } from './sram-codec.constants';
import type { SlotStatus, SramSlot } from './sram-codec.type';

const hasFileMarker = (sram: Uint8Array, offset: number): boolean => {
  const at = offset + MARKER_OFFSET;
  return ((sram[at] ?? 0) | ((sram[at + 1] ?? 0) << 8)) === FILE_MARKER;
};

const slotStatus = (sram: Uint8Array, slot: SramSlot): SlotStatus => {
  const primary = slot * SLOT_BYTES;
  const mirror = primary + BACKUP_OFFSET;
  const offset = slotBlockOffset(sram, slot);
  if (offset === primary) return hasFileMarker(sram, primary) ? 'valid' : 'empty';
  if (offset === mirror) return hasFileMarker(sram, mirror) ? 'mirror-only' : 'empty';
  return hasFileMarker(sram, primary) || hasFileMarker(sram, mirror) ? 'damaged' : 'empty';
};

export { slotStatus };
