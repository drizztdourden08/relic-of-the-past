/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import type { GbaRomReader } from '../rom/gba-rom';
import { extractDungeonPalette } from '../sources/gba-alttp';

const roomPaletteRecord = (rom: GbaRomReader, room: DungeonRoomRecord): Buffer =>
  extractDungeonPalette(rom, room.header.palette);

export { roomPaletteRecord };
