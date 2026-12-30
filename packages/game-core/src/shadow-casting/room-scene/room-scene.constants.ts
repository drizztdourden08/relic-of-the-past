/* @layer bridge-wasm @kind constants */
import { TILE_PX } from '../area-tiles';
import type { FlameKind, PictureKind } from './room-scene.type';

const ROOM_TILES = 64;
const ROOM_CELLS = ROOM_TILES * ROOM_TILES;
const TILE_NUMBER = 0x3ff;
const PALETTE_SHIFT = 10;
const PALETTE_MASK = 7;
const PALETTE_COLORS = 16;
const BLACK_PICTURE = 'black';
const NOTHING: Readonly<Record<PictureKind, number>> = { wall: 0, standing: 0, floor: 0 };

const WALL_NATURES: ReadonlySet<number> = new Set([
  0x01, 0x02, 0x04, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x1a, 0x1b, 0x28, 0x29, 0x2a, 0x2b, 0x54, 0x6c, 0x6d, 0x6e, 0x6f,
]);
const STANDING_NATURES: ReadonlySet<number> = new Set([0x27, 0x50, 0x51, 0x52, 0x53, 0x55, 0x56, 0x57, 0x63]);

const STANDING_HEIGHT = 11;
const LARGEST_STANDING = 40;
const LOWER_FLOOR = -18;
const ROOF_HEIGHT = 36;
const WALL_TILES = 3;
const FILLER_SHARE = 0.06;
const DEEPEST_WALL = 255;
const WIDEST_STAIR = 4;
const ROOF_MARK = 255;
const ROOM_SIDE = ROOM_TILES * TILE_PX;
const ROOM_SIZE = { cols: ROOM_TILES, rows: ROOM_TILES, width: ROOM_SIDE, height: ROOM_SIDE };

const FLAMES: ReadonlyMap<number, FlameKind> = new Map([
  [0x1c0, { height: 20, radius: 150, strength: 1 }],
  [0x1c2, { height: 24, radius: 160, strength: 1 }],
  [0x1c6, { height: 34, radius: 120, strength: 0.8 }],
  [0x1c7, { height: 34, radius: 120, strength: 0.8 }],
]);
const FLAME_COLOR = '#ffa452';

export {
  BLACK_PICTURE, DEEPEST_WALL, FILLER_SHARE, FLAMES, FLAME_COLOR, LARGEST_STANDING, LOWER_FLOOR, NOTHING, PALETTE_COLORS, PALETTE_MASK,
  PALETTE_SHIFT, ROOF_HEIGHT, ROOF_MARK, ROOM_CELLS, ROOM_SIDE, ROOM_SIZE, ROOM_TILES, STANDING_HEIGHT, STANDING_NATURES, TILE_NUMBER,
  WALL_NATURES, WALL_TILES, WIDEST_STAIR,
};
