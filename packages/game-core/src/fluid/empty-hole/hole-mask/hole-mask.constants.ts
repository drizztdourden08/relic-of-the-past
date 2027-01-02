/* @layer bridge-wasm @kind constants */
const ROOM_TILES = 64;
const TILE = 8;
const ROOM_CELLS = ROOM_TILES * ROOM_TILES;
const ROOM_PIXELS = ROOM_TILES * TILE;
const FARTHEST = 255;
const TILE_NUMBER = 0x3ff;
const HOLE_TILES: ReadonlySet<number> = new Set([0x1e9, 0x1da, 0x1db, 0x1dc, 0x1dd, 0x1de, 0x1df, 0x6a, 0x6b, 0x6c, 0x7a, 0x7b, 0x45, 0x115, 0x125]);
const WALL_TILES = [0x60, 0x61, 0x70, 0x71] as const;
const WALL_SIDE = 16;
const WALL_ROW = 2;
const INKS_PER_ROW = 16;

export { FARTHEST, HOLE_TILES, INKS_PER_ROW, ROOM_CELLS, ROOM_PIXELS, ROOM_TILES, TILE, TILE_NUMBER, WALL_ROW, WALL_SIDE, WALL_TILES };
