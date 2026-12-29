/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomHeader } from '../../../dungeon/model';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { FULL_HEADER_BYTES } from '../header-record-length';
import { parseHeaderBytes } from './parse-header-bytes';

const parseRoomHeader = (rom: GbaRomReader, address: number, storedBytes: number): DungeonRoomHeader => {
  const raw = Buffer.alloc(FULL_HEADER_BYTES);
  rom.romSlice(address, storedBytes).copy(raw);
  return parseHeaderBytes(raw);
};

export { parseRoomHeader };
