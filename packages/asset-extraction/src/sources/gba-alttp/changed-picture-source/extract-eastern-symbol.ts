/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { BG_SHEET_POINTER_TABLE, POINTER_BYTES } from '../graphics-source/graphics-source.constants';
import { loadPalaceSheet } from '../graphics-source/load-palace-sheet';
import { EASTERN_SHEETS, EASTERN_SYMBOL_TILE, PACKED_TILE_BYTES } from './changed-picture-source.constants';
import { toThreePlanes } from './to-three-planes';

const extractEasternSymbol = (rom: GbaRomReader): Buffer => Buffer.concat(EASTERN_SHEETS.map((id) => {
  const sheet = loadPalaceSheet(rom, rom.romUint32(BG_SHEET_POINTER_TABLE + id * POINTER_BYTES));
  const first = EASTERN_SYMBOL_TILE * PACKED_TILE_BYTES;
  return toThreePlanes(convertGbaSheetToSnes4bpp(sheet.subarray(first, first + PACKED_TILE_BYTES)));
}));

export { extractEasternSymbol };
