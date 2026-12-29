/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import { SNES_4BPP_TILE_BYTES } from '../graphics/gba-native/gba-native.constants';
import { hasDarkSheet } from './engine-layer-byte';

const DARK_SHEET_LAYER = 1;
const HUD_PALETTE_ROW = 1;
const TILE_MASK = 0x3ff;
const PALETTE_SHIFT = 10;
const PALETTE_MASK = 7;
const BYTES_PER_ROW = 2;
const FIRST_PLANES_BYTES = 16;

const isDarkRoom = (room: DungeonRoomRecord): boolean => hasDarkSheet(room.header.nativeBytes.readUInt8(0));

const sheetTiles = (room: DungeonRoomRecord): Set<number> => {
  const words = room.layers[DARK_SHEET_LAYER]?.snesWords ?? [];
  return new Set([...words].filter(word => (word >> PALETTE_SHIFT & PALETTE_MASK) === HUD_PALETTE_ROW).map(word => word & TILE_MASK));
};

/**
 * The lamp's cone in the dark room has a rim of single black dots. The cartridge draws them in
 * colour 1 of a palette row that is the HUD's here, where that colour is a grey. Colour 3 of the
 * same row is black in both, and the solid part of the dark sheet uses it already.
 */
const blackLampRim = (bgTiles: Buffer, rooms: readonly DungeonRoomRecord[]): Buffer => {
  const tiles = Buffer.from(bgTiles);
  for (const tile of rooms.filter(isDarkRoom).flatMap(room => [...sheetTiles(room)])) {
    const start = tile * SNES_4BPP_TILE_BYTES;
    for (let at = start; at < start + FIRST_PLANES_BYTES; at += BYTES_PER_ROW) {
      const upperPlanes = tiles.readUInt8(at + FIRST_PLANES_BYTES) | tiles.readUInt8(at + FIRST_PLANES_BYTES + 1);
      tiles[at + 1] = tiles.readUInt8(at + 1) | (tiles.readUInt8(at) & ~upperPlanes);
    }
  }
  return tiles;
};

export { blackLampRim };
