/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  FIRST_SPRITE_PALETTE_BYTE, ROOM_PALETTE_ENTRY_BYTES, ROOM_PALETTE_TABLE, SPRITE_PALETTE_BYTES_PER_ROOM,
} from './sprite-palette-source.constants';

const extractRoomSpritePaletteSet = (rom: GbaRomReader, paletteId: number): Buffer => {
  if (!Number.isInteger(paletteId) || paletteId < 0 || paletteId > 0xff) throw new Error('Invalid room palette ID');
  const entry = ROOM_PALETTE_TABLE + paletteId * ROOM_PALETTE_ENTRY_BYTES;
  return Buffer.from(rom.romSlice(entry + FIRST_SPRITE_PALETTE_BYTE, SPRITE_PALETTE_BYTES_PER_ROOM));
};

export { extractRoomSpritePaletteSet };
