/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { SHEET_WIDE, TILE_BYTES } from './title-source.constants';

const readTitleTiles = (sheet: Uint8Array, { row, tiles }: { row: number; tiles: number }): Buffer[] =>
  Array.from({ length: tiles }, (_, column) => {
    const tile = row * SHEET_WIDE + column;
    return convertGbaSheetToSnes4bpp(sheet.subarray(tile * TILE_BYTES, (tile + 1) * TILE_BYTES));
  });

export { readTitleTiles };
