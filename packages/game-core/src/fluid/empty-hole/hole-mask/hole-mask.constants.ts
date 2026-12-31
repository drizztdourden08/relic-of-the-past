/* @layer bridge-wasm @kind constants */
const ROOM_TILES = 64;
const TILE = 8;
const ROOM_PIXELS = ROOM_TILES * TILE;
const FARTHEST = 255;

const HOLE_TILES: ReadonlySet<number> = new Set([0x1e9, 0x1da, 0x1db, 0x1dc, 0x1dd, 0x1de, 0x1df, 0x6a, 0x6b, 0x6c, 0x7a, 0x7b, 0x45, 0x115, 0x125]);

export { FARTHEST, HOLE_TILES, ROOM_PIXELS, ROOM_TILES, TILE };
