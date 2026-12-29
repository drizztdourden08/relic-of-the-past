/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  DARK_LINK_TABLES, DARK_LINK_TABLES_END, FOUR_SWORDS_COLOUR_BYTES, FOUR_SWORDS_COLOURS,
  FOUR_SWORDS_SHEET, FOUR_SWORDS_SHEET_TILES, FOUR_SWORDS_TABLES, FOUR_SWORDS_TABLES_END,
  SHEET_TILE_BYTES,
} from './dark-link-source.constants';

const extractSwordTiles = (rom: GbaRomReader): Buffer[] => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(FOUR_SWORDS_SHEET)).data;
  return FOUR_SWORDS_SHEET_TILES.map(tile =>
    convertGbaSheetToSnes4bpp(sheet.subarray(tile * SHEET_TILE_BYTES, (tile + 1) * SHEET_TILE_BYTES)));
};

const extractDarkLinkRecord = (rom: GbaRomReader): Buffer => Buffer.concat([
  rom.romSlice(DARK_LINK_TABLES, DARK_LINK_TABLES_END - DARK_LINK_TABLES),
  rom.romSlice(FOUR_SWORDS_TABLES, FOUR_SWORDS_TABLES_END - FOUR_SWORDS_TABLES),
  ...extractSwordTiles(rom),
  rom.romSlice(FOUR_SWORDS_COLOURS, FOUR_SWORDS_COLOUR_BYTES),
]);

export { extractDarkLinkRecord };
