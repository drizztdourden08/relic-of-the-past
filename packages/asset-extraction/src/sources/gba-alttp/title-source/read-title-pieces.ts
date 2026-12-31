/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { SHEET_WIDE, TILE_BYTES } from './title-source.constants';

const QUARTERS: readonly (readonly [number, number])[] = [[0, 0], [1, 0], [0, 1], [1, 1]];

const readTitlePieces = (sheet: Uint8Array, { row, column, pieces }: { row: number; column: number; pieces: number }): Buffer[] =>
  Array.from({ length: pieces }, (_, piece) => QUARTERS.map(([x, y]) => {
    const tile = (row + y) * SHEET_WIDE + column + piece * 2 + x;
    return convertGbaSheetToSnes4bpp(sheet.subarray(tile * TILE_BYTES, (tile + 1) * TILE_BYTES));
  })).flat();

export { readTitlePieces };
