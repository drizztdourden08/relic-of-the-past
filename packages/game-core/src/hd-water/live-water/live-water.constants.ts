/* @layer bridge-wasm @kind constants */
const CORE_WORDS = { data: 0, size: 1, colors: 2, brightness: 3, isVeilHalf: 4, shiftX: 5, shiftY: 6 } as const;
const CORE_WORD_COUNT = 7;
const ENTRY_PLANES = 2;
const ROOM_KEYS = 0x1000;
const HIGHEST = 120;
const HALF_VEIL = 0.5;
const PALETTE_WORDS = 256;
const FULL_BRIGHTNESS = 15;

export {
  CORE_WORD_COUNT, CORE_WORDS, ENTRY_PLANES, FULL_BRIGHTNESS, HALF_VEIL, HIGHEST, PALETTE_WORDS, ROOM_KEYS,
};
