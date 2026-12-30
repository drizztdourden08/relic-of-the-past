/* @layer bridge-wasm @kind constants */
import type { FlameKind } from './room-scene.type';

const ROOM_TILES = 64;
const ROOM_CELLS = ROOM_TILES * ROOM_TILES;
const TILE_NUMBER = 0x3ff;

const WALL_NATURES: ReadonlySet<number> = new Set([
  0x01, 0x02, 0x04, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x1a, 0x1b, 0x28, 0x29, 0x2a, 0x2b, 0x54, 0x6c, 0x6d, 0x6e, 0x6f,
]);
const THING_NATURES: ReadonlySet<number> = new Set([0x27, 0x50, 0x51, 0x52, 0x53, 0x55, 0x56, 0x57, 0x63]);

const THING_HEIGHT = 11;
const LARGEST_THING = 40;
const LOWER_FLOOR = -18;
const ROOF_HEIGHT = 36;
const WALL_TILES = 3;
const FILLER_SHARE = 0.06;

const FLAMES: ReadonlyMap<number, FlameKind> = new Map([
  [0x1c0, { height: 20, radius: 150, strength: 1 }],
  [0x1c2, { height: 24, radius: 160, strength: 1 }],
  [0x1c6, { height: 34, radius: 120, strength: 0.8 }],
  [0x1c7, { height: 34, radius: 120, strength: 0.8 }],
]);
const FLAME_COLOR = '#ffa452';

export {
  FILLER_SHARE, FLAMES, FLAME_COLOR, LARGEST_THING, LOWER_FLOOR, ROOF_HEIGHT, ROOM_CELLS, ROOM_TILES, THING_HEIGHT, THING_NATURES, TILE_NUMBER, WALL_NATURES,
  WALL_TILES,
};
