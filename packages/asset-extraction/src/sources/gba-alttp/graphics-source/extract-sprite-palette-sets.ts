/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  PALETTE_INFO_BYTES, PALETTE_INFO_TABLE, SPRITE_SET_COUNT, SPRITE_SET_OFFSET,
} from './graphics-source.constants';

const extractSpritePaletteSets = (rom: GbaRomReader, paletteId: number): Buffer => {
  if (!Number.isInteger(paletteId) || paletteId < 0 || paletteId > 0xff) throw new Error('Invalid dungeon palette ID');
  return Buffer.from(rom.romSlice(PALETTE_INFO_TABLE + paletteId * PALETTE_INFO_BYTES + SPRITE_SET_OFFSET, SPRITE_SET_COUNT));
};

export { extractSpritePaletteSets };
