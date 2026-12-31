/* @layer shared-asset-extraction @kind logic */
import { decompressGbaLz77 } from '../../../compression/gba-lz77';
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import { gbaAddressToOffset } from '../../../rom/gba-rom';
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { TitleLogo } from './read-title-logo.type';
import { readTitleMap } from './read-title-map';
import {
  FIRST_LOGO_ROW, LOGO_ROWS, MAP_SIDE, TILE_BYTES, TITLE_ENGLISH_TILE, TITLE_ENGLISH_TILES, TITLE_TILES,
} from './title-source.constants';
import { COLOUR_ROW_SHIFT, SECOND_ROW, TILE_MASK } from './read-title-logo.constants';

const readLogoSheet = (rom: GbaRomReader): Buffer => {
  const sheet = Buffer.from(decompressGbaLz77(rom, gbaAddressToOffset(TITLE_TILES)).data);
  sheet.set(decompressGbaLz77(rom, gbaAddressToOffset(TITLE_ENGLISH_TILES)).data, TITLE_ENGLISH_TILE * TILE_BYTES);
  return sheet;
};

const readTitleLogo = (rom: GbaRomReader): TitleLogo => {
  const sheet = readLogoSheet(rom), map = readTitleMap(rom);
  const order: number[] = [];
  const cells = Buffer.alloc(LOGO_ROWS.count * MAP_SIDE * 2);
  for (let cell = 0; cell < LOGO_ROWS.count * MAP_SIDE; cell++) {
    const word = map.readUInt16LE((LOGO_ROWS.first * MAP_SIDE + cell) * 2), tile = word & TILE_MASK;
    if (!order.includes(tile)) order.push(tile);
    const isSecond = word >> COLOUR_ROW_SHIFT === FIRST_LOGO_ROW + 1;
    cells.writeUInt16LE(order.indexOf(tile) | (isSecond ? SECOND_ROW : 0), cell * 2);
  }
  return { cells, tiles: order.map((tile) => convertGbaSheetToSnes4bpp(sheet.subarray(tile * TILE_BYTES, (tile + 1) * TILE_BYTES))) };
};

export { readTitleLogo };
