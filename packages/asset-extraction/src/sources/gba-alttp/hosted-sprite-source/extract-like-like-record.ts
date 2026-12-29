/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  HELD_PLAYER_FACINGS, HELD_PLAYER_FACING_BYTES, LIKE_LIKE_SHEET, LIKE_LIKE_SPEED_BYTES, LIKE_LIKE_SPEED_TABLES,
  LIKE_LIKE_TILES, TILE_BYTES,
} from './hosted-sprite-source.constants';

const extractLikeLikeRecord = (rom: GbaRomReader): Buffer => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(LIKE_LIKE_SHEET)).data;
  const tiles = LIKE_LIKE_TILES.map(tile =>
    convertGbaSheetToSnes4bpp(sheet.subarray(tile * TILE_BYTES, (tile + 1) * TILE_BYTES)));
  return Buffer.concat([
    rom.romSlice(LIKE_LIKE_SPEED_TABLES, LIKE_LIKE_SPEED_BYTES),
    ...tiles,
    rom.romSlice(HELD_PLAYER_FACINGS, HELD_PLAYER_FACING_BYTES),
  ]);
};

export { extractLikeLikeRecord };
