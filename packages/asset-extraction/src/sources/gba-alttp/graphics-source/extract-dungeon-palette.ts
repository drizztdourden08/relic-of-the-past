/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  DUNGEON_PALETTE_SETS, DUNGEON_PALETTE_SIZE, PALETTE_INFO_BYTES, PALETTE_INFO_TABLE,
} from './graphics-source.constants';

const extractDungeonPalette = (rom: GbaRomReader, paletteId: number): Buffer => {
  if (!Number.isInteger(paletteId) || paletteId < 0 || paletteId > 0xff) throw new Error('Invalid dungeon palette ID');
  const backgroundSet = rom.romByte(PALETTE_INFO_TABLE + paletteId * PALETTE_INFO_BYTES);
  return Buffer.from(rom.romSlice(DUNGEON_PALETTE_SETS + backgroundSet * DUNGEON_PALETTE_SIZE, DUNGEON_PALETTE_SIZE));
};

export { extractDungeonPalette };
