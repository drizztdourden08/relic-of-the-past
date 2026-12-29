/* @layer bridge-wasm @kind constants */
import type { SaveField } from './save-field.type';

const BYTE_WIDTH = 1;
const WORD_WIDTH = 2;
const BYTE_MASK = 0xff;
const WORD_MASK = 0xffff;
const BYTE_BITS = 8;
const HEX_RADIX = 16;

const DUNGEON_COUNT = 14;
const MAPPED_DUNGEON_COUNT = 15;
const TOP_DUNGEON_BIT = 0x8000;

const NO_FIELDS: readonly SaveField[] = [];

export {
  BYTE_BITS, BYTE_MASK, BYTE_WIDTH, DUNGEON_COUNT, HEX_RADIX, MAPPED_DUNGEON_COUNT, NO_FIELDS, TOP_DUNGEON_BIT, WORD_MASK, WORD_WIDTH,
};
