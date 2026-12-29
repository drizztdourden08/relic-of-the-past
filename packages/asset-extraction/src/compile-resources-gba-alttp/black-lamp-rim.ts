/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import { SNES_4BPP_TILE_BYTES } from '../graphics/gba-native/gba-native.constants';
import {
  BYTES_PER_ROW,
  DARK_SHEET_LAYER,
  FIRST_PLANES_BYTES,
  HUD_PALETTE_ROW,
  PALETTE_MASK,
  PALETTE_SHIFT,
  TILE_MASK,
} from './black-lamp-rim.constants';
import { hasDarkSheet } from './has-dark-sheet';

const isDarkRoom = (room: DungeonRoomRecord): boolean => hasDarkSheet(room.header.nativeBytes.readUInt8(0));

const sheetTiles = (room: DungeonRoomRecord): Set<number> => {
  const words = room.layers[DARK_SHEET_LAYER]?.snesWords ?? [];
  return new Set([...words].filter(word => (word >> PALETTE_SHIFT & PALETTE_MASK) === HUD_PALETTE_ROW).map(word => word & TILE_MASK));
};

const turnColourOneIntoThree = (tiles: Buffer, tile: number): void => {
  const start = tile * SNES_4BPP_TILE_BYTES;
  for (let at = start; at < start + FIRST_PLANES_BYTES; at += BYTES_PER_ROW) {
    const upperPlanes = tiles.readUInt8(at + FIRST_PLANES_BYTES) | tiles.readUInt8(at + FIRST_PLANES_BYTES + 1);
    tiles[at + 1] = tiles.readUInt8(at + 1) | (tiles.readUInt8(at) & ~upperPlanes);
  }
};

const blackLampRim = (bgTiles: Buffer, rooms: readonly DungeonRoomRecord[]): Buffer => {
  const tiles = Buffer.from(bgTiles);
  for (const tile of rooms.filter(isDarkRoom).flatMap(room => [...sheetTiles(room)])) turnColourOneIntoThree(tiles, tile);
  return tiles;
};

export { blackLampRim };
