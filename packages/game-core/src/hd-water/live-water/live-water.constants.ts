/* @layer bridge-wasm @kind constants */
const CORE_WORDS = { data: 0, size: 1, colors: 2, brightness: 3, isVeilHalf: 4, shiftX: 5, shiftY: 6 } as const;
const CORE_WORD_COUNT = 7;
const ENTRY_PLANES = 2;
const ROOM_KEYS = 0x1000;
const HIGHEST = 120;
const LEAST_BANK = 14;
const BANK_PX = 24;
const COLUMNS_A_STEP = 128;
const SHORE_PX = 32;
const POST_PX = 6;
const HALF_VEIL = 0.5;
const PALETTE_WORDS = 256;
const FULL_BRIGHTNESS = 15;

export {
  BANK_PX, COLUMNS_A_STEP, CORE_WORD_COUNT, CORE_WORDS, ENTRY_PLANES, FULL_BRIGHTNESS, HALF_VEIL, HIGHEST, LEAST_BANK, PALETTE_WORDS, POST_PX, ROOM_KEYS, SHORE_PX,
};
