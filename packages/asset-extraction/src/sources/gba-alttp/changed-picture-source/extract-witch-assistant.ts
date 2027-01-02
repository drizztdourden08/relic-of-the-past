/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  EXTRA_SHEET_COLUMNS, EXTRA_SPRITE_SHEET, PACKED_TILE_BYTES, WITCH_HELPER_COLUMNS, WITCH_HELPER_FIRST_TILE, WITCH_HELPER_ROWS,
} from './changed-picture-source.constants';

const extractWitchAssistant = (rom: GbaRomReader): Buffer => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(EXTRA_SPRITE_SHEET)).data;
  return Buffer.concat(Array.from({ length: WITCH_HELPER_ROWS }, (_, row) => {
    const first = (WITCH_HELPER_FIRST_TILE + row * EXTRA_SHEET_COLUMNS) * PACKED_TILE_BYTES;
    return convertGbaSheetToSnes4bpp(sheet.subarray(first, first + WITCH_HELPER_COLUMNS * PACKED_TILE_BYTES));
  }));
};

export { extractWitchAssistant };
