/* @layer bridge-wasm @kind constants */
const NAME_OFFSET = 0x3d9;
const NAME_LENGTH = 6;
const FIRST_DIGIT_TILE = 0x76;
const DIGIT_TILE_SHIFT = 0x42;
const DIGIT_COUNT = 10;
const SPECIAL_TILE_CODES: ReadonlyMap<number, number> = new Map([
  [0x5f, 0x08],
  [0x60, 0x22],
  [0x61, 0x3e],
]);

const KANA_NAME_BIT = 0x200;

const KANA_TILE_MASK = 0x1ff;

const NAME_BLANK_WORD = 0xa9;

const NAME_BLANK_CHAR = ' ';

const US_NAME_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!?-.,()';

const KANA_NAME_GLYPHS = 0xca;

export {
  DIGIT_COUNT, DIGIT_TILE_SHIFT, FIRST_DIGIT_TILE, KANA_NAME_BIT, KANA_NAME_GLYPHS, KANA_TILE_MASK, NAME_BLANK_CHAR,
  NAME_BLANK_WORD, NAME_LENGTH, NAME_OFFSET, SPECIAL_TILE_CODES, US_NAME_CHARS,
};
