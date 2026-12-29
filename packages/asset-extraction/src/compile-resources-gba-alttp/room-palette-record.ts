/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import type { GbaRomReader } from '../rom/gba-rom';
import { extractDungeonPalette, extractSpritePaletteSets } from '../sources/gba-alttp';

const roomPaletteRecord = (rom: GbaRomReader, room: DungeonRoomRecord): Buffer =>
  Buffer.concat([extractDungeonPalette(rom, room.header.palette), extractSpritePaletteSets(rom, room.header.palette)]);

export { roomPaletteRecord };
