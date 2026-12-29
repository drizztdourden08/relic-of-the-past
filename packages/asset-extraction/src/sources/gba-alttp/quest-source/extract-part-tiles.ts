/* @layer shared-asset-extraction @kind logic */
import { convertGbaSheetToSnes4bpp } from '../../../graphics/gba-native';
import type { GbaRomReader } from '../../../rom/gba-rom';
import { HEADER_POINTER_TABLE } from '../dungeon-source/dungeon-source.constants';
import { readRoomPointer } from '../dungeon-source/read-room-pointer';
import {
  ENEMY_TILESET_OFFSET, SHEETS_PER_TILESET, SPRITE_TILESET_TABLE, TILE_BYTES,
} from '../graphics-source/graphics-source.constants';
import {
  ROOM_HEADER_SPRITE_SET, SHEET_TILE_MASK, SHEET_TILE_SHIFT, SPRITE_PAGE_ROW_TILES, SPRITE_PAGE_TILE_MASK,
} from './lumberjack.constants';
import { SPRITE_PART_BIG } from './quest-source.constants';
import type { GbaSpritePart, GbaSpriteTile } from './quest-source.type';
import { readSpriteSheet } from './read-sprite-sheet';

const tilesOfPart = (part: GbaSpritePart): number[] => {
  const tile = part.charFlags & SPRITE_PAGE_TILE_MASK;
  return part.size === SPRITE_PART_BIG ? [tile, tile + 1, tile + SPRITE_PAGE_ROW_TILES, tile + SPRITE_PAGE_ROW_TILES + 1] : [tile];
};

const extractPartTiles = (rom: GbaRomReader, room: number, parts: GbaSpritePart[]): GbaSpriteTile[] => {
  const spriteSet = rom.romByte(readRoomPointer(rom, HEADER_POINTER_TABLE, room) + ROOM_HEADER_SPRITE_SET);
  const sheetIds = rom.romSlice(SPRITE_TILESET_TABLE + (spriteSet + ENEMY_TILESET_OFFSET) * SHEETS_PER_TILESET, SHEETS_PER_TILESET);
  const tiles = [...new Set(parts.flatMap(tilesOfPart))].sort((a, b) => a - b);
  return tiles.map(tile => {
    const sheet = readSpriteSheet(rom, sheetIds.readUInt8(tile >>> SHEET_TILE_SHIFT));
    const offset = (tile & SHEET_TILE_MASK) * TILE_BYTES;
    return { tile, snes4bpp: convertGbaSheetToSnes4bpp(sheet.subarray(offset, offset + TILE_BYTES)) };
  });
};

export { extractPartTiles };
