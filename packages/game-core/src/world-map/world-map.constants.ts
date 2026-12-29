/* @layer bridge-wasm @kind constants */
import type { WorldMapSide } from './world-map.type';

const TILE_PX = 8;

const MAP_TILES = 64;

const BLOCK_TILES = 32;

/** The other world replaces the middle block of the map and keeps the frame. */
const MIDDLE_AT = 16;

const PALETTE_AT: Readonly<Record<WorldMapSide, number>> = { light: 0, dark: 128 };

/** Colour numbers the map uses for water and nothing else. */
const WATER_COLOURS: Readonly<Record<WorldMapSide, ReadonlySet<number>>> = {
  light: new Set([0x26, 0x27, 0x2a, 0x3c, 0x49, 0x4a, 0x69]),
  dark: new Set([0x19, 0x26, 0x27, 0x3c, 0x49, 0x59, 0x69]),
};

const ASSET_NAMES = {
  graphics: 'kOverworldMapGfx', light: 'kLightOverworldTilemap', dark: 'kDarkOverworldTilemap', palette: 'kOverworldMapPaletteData',
} as const;

export { ASSET_NAMES, BLOCK_TILES, MAP_TILES, MIDDLE_AT, PALETTE_AT, TILE_PX, WATER_COLOURS };
