/* @layer bridge-wasm @kind constants */
const HEADER = {
  mask: 0, width: 1, height: 2, cast: 4, castCount: 5, vram: 6, cgram: 7, groundTiles: 8, attributes: 9,
  stage: 11, overlay: 12, mainModule: 13, submodule: 14, area: 15, isBig: 16, isFresh: 17, pendants: 18,
} as const;
const HEADER_WORDS = 19;
const CAST_FIELDS = 10;
const RAIN_OVERLAY = 0x9f;
const MIST_OVERLAYS: ReadonlySet<number> = new Set([0x97, 0x9d]);
const AREA_STRIDE = 128;
const SCREEN_TILES = 64;
const VRAM_WORDS = 0x8000;
const CGRAM_WORDS = 0x100;
const ATTRIBUTE_BYTES = 0x200;
const LIGHT_SCENE_FLAGS = { off: 0, record: 1, recordWithoutOvals: 3 } as const;

export {
  AREA_STRIDE, ATTRIBUTE_BYTES, CAST_FIELDS, CGRAM_WORDS, HEADER, HEADER_WORDS, LIGHT_SCENE_FLAGS, MIST_OVERLAYS, RAIN_OVERLAY, SCREEN_TILES, VRAM_WORDS,
};
