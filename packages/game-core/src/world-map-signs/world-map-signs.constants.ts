/* @layer bridge-wasm @kind constants */
import type { SignPlace, WorldSignName } from './world-map-signs.type';

const SIGN_ASSETS = { sheets: 'kSprGfx', palette: 'kPalette_MainSpr' } as const;

const MAP_SHEET = { index: 5, firstTile: 32 } as const;

const BIRD_SHEET = 0x58;

const TILE = 8;

const TILE_BYTES_3BPP = 24;

const TILE_BYTES_4BPP = 32;

const TILES_PER_LINE = 16;

const PALETTE_ROW = 15;

const UPPER_HALF = 8;

const SIGN_SIZE = 18;

const DARK_EDGE = 0xff161218;

const BESIDE: readonly number[] = [-1, 0, 1];

const HERO_HEAD_TILE = 782;

const mapSign = (tile: number, row: number, tiles: 1 | 2 = 2): SignPlace => ({ sheet: 'map', tile, tiles, row });

const birdSign = (tile: number): SignPlace => ({ sheet: 'bird', tile, tiles: 2, row: 1 });

const SIGN_PLACES: Readonly<Record<WorldSignName, SignPlace>> = {
  'pendant-green': mapSign(0, 4),
  'pendant-red': mapSign(0, 1),
  'pendant-blue': mapSign(0, 2),
  crystal: mapSign(4, 2),
  sword: mapSign(2, 2),
  tower: mapSign(6, 1),
  mirror: mapSign(10, 2),
  spot: mapSign(9, 1, 1),
  'bird-sits': birdSign(14),
  'bird-up': birdSign(0),
  'bird-level': birdSign(2),
  'bird-down': birdSign(4),
  'number-1': mapSign(31, 1, 1),
  'number-2': mapSign(25, 1, 1),
  'number-3': mapSign(12, 1, 1),
  'number-4': mapSign(13, 1, 1),
  'number-5': mapSign(14, 1, 1),
  'number-6': mapSign(15, 1, 1),
  'number-7': mapSign(28, 1, 1),
  'number-8': mapSign(29, 1, 1),
  'number-9': mapSign(30, 1, 1),
};

export {
  BESIDE, BIRD_SHEET, DARK_EDGE, HERO_HEAD_TILE, MAP_SHEET, PALETTE_ROW, SIGN_ASSETS, SIGN_PLACES, SIGN_SIZE, TILE,
  TILE_BYTES_3BPP, TILE_BYTES_4BPP, TILES_PER_LINE, UPPER_HALF,
};
