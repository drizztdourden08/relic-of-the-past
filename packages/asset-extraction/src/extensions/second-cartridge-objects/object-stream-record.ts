/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { objectListEnd } from './object-list-end';
import {
  OBJECT_STREAM_POINTER_TABLE, POINTER_BYTES, STREAM_HEADER_BYTES, STREAM_LAYERS,
} from './second-cartridge-objects.constants';

const objectStreamRecord = (rom: GbaRomReader, roomId: number): Buffer => {
  const start = rom.romUint32(OBJECT_STREAM_POINTER_TABLE + roomId * POINTER_BYTES);
  let end = start + STREAM_HEADER_BYTES;
  for (let layer = 0; layer < STREAM_LAYERS; layer++) end = objectListEnd(rom, end);
  return rom.romSlice(start, end - start);
};

export { objectStreamRecord };
