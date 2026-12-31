/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { fourColourTile } from './four-colour-tile';
import {
  MENU_PARTS_COLOUR_BYTES, MENU_PARTS_LAST_COLOURS, MENU_PARTS_SHEET, MENU_PARTS_SHEET_TILES,
} from './menu-parts-source.constants';

const extractMenuPartsRecord = (rom: GbaRomReader): Buffer => {
  const sheet = decompressGbaLz77(rom, gbaAddressToOffset(MENU_PARTS_SHEET)).data;
  return Buffer.concat([
    ...MENU_PARTS_SHEET_TILES.map(tile => fourColourTile(sheet, tile)),
    rom.romSlice(MENU_PARTS_LAST_COLOURS, MENU_PARTS_COLOUR_BYTES),
  ]);
};

export { extractMenuPartsRecord };
