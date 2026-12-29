/* @layer bridge-wasm @kind constants */
const TILE_PX = 8;
const TILE_PIXELS = TILE_PX * TILE_PX;
const TILE_WORDS = 16;
const TILE_NUMBER_MASK = 0x3ff;
const ATTRIBUTE_MASK = 0x1ff;
const VRAM_MASK = 0x7fff;
const MIRROR_X = 0x4000;
const MIRROR_Y = 0x8000;
const PALETTE_SHIFT = 10;
const PALETTE_ROW_MASK = 7;
const FNV_START = 0x811c9dc5;
const FNV_PRIME = 0x01000193;

const CLIFF_ATTRIBUTES: ReadonlySet<number> = new Set([
  0x01, 0x02, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x1a, 0x1b, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f,
]);
const STANDING_ATTRIBUTES: ReadonlySet<number> = new Set([
  0x01, 0x02, 0x03, 0x27, 0x50, 0x51, 0x52, 0x53, 0x54, 0x55, 0x56, 0x57,
]);
const DEEP_WATER_ATTRIBUTE = 0x08;

export {
  ATTRIBUTE_MASK, CLIFF_ATTRIBUTES, DEEP_WATER_ATTRIBUTE, FNV_PRIME, FNV_START, MIRROR_X, MIRROR_Y, PALETTE_ROW_MASK, PALETTE_SHIFT,
  STANDING_ATTRIBUTES, TILE_NUMBER_MASK, TILE_PIXELS, TILE_PX, TILE_WORDS, VRAM_MASK,
};
