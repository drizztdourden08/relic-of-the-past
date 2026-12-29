/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { decodeGbaPacked4bppTile, encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  MENU_PARTS_COLOUR_BYTES, MENU_PARTS_LAST_COLOURS, MENU_PARTS_SHADED_TILE_BYTES, MENU_PARTS_SHADES, MENU_PARTS_SHEET,
  MENU_PARTS_SHEET_TILES, MENU_PARTS_TILE_BYTES,
} from './menu-parts-source.constants';

const fourColourTile = (sheet: Uint8Array, tile: number): Buffer => {
  const shades = decodeGbaPacked4bppTile(sheet, tile * MENU_PARTS_TILE_BYTES).map(colour => MENU_PARTS_SHADES[colour] ?? 0);
  return encodeSnesPlanar4bppTile(shades).subarray(0, MENU_PARTS_SHADED_TILE_BYTES);
};

const extractMenuPartsRecord = (rom: GbaRomReader): Buffer => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(MENU_PARTS_SHEET)).data;
  return Buffer.concat([
    ...MENU_PARTS_SHEET_TILES.map(tile => fourColourTile(sheet, tile)),
    rom.romSlice(MENU_PARTS_LAST_COLOURS, MENU_PARTS_COLOUR_BYTES),
  ]);
};

export { extractMenuPartsRecord };
