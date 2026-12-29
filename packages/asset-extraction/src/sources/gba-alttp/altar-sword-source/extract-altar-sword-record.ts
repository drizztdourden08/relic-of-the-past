/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ALTAR_SWORD_COLOUR_BYTES, ALTAR_SWORD_COLOURS, ALTAR_SWORD_PIECE_BYTES, ALTAR_SWORD_PIECES,
  ALTAR_SWORD_SHEET, ALTAR_SWORD_SHEET_TILES, ALTAR_SWORD_TILE_BYTES,
} from './altar-sword-source.constants';

const extractAltarSwordTiles = (rom: GbaRomReader): Buffer[] => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(ALTAR_SWORD_SHEET)).data;
  return ALTAR_SWORD_SHEET_TILES.map(tile =>
    convertGbaSheetToSnes4bpp(sheet.subarray(tile * ALTAR_SWORD_TILE_BYTES, (tile + 1) * ALTAR_SWORD_TILE_BYTES)));
};

const extractAltarSwordRecord = (rom: GbaRomReader): Buffer => Buffer.concat([
  rom.romSlice(ALTAR_SWORD_PIECES, ALTAR_SWORD_PIECE_BYTES),
  ...extractAltarSwordTiles(rom),
  rom.romSlice(ALTAR_SWORD_COLOURS, ALTAR_SWORD_COLOUR_BYTES),
]);

export { extractAltarSwordRecord };
