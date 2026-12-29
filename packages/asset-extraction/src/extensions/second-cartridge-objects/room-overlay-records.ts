/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { objectListEnd } from './object-list-end';
import {
  BASE_OVERLAY_COUNT, OVERLAY_COUNT, OVERLAY_POINTER_TABLE, POINTER_BYTES,
} from './second-cartridge-objects.constants';

const roomOverlayRecords = (rom: GbaRomReader): Buffer[] => {
  const records: Buffer[] = [];
  for (let overlay = BASE_OVERLAY_COUNT; overlay < OVERLAY_COUNT; overlay++) {
    const start = rom.romUint32(OVERLAY_POINTER_TABLE + overlay * POINTER_BYTES);
    records.push(rom.romSlice(start, objectListEnd(rom, start) - start));
  }
  return records;
};

export { roomOverlayRecords };
