/* @layer bridge-wasm @kind constants */
const CORE_WORDS = { data: 0, size: 1, colors: 2, brightness: 3, isVeilHalf: 4, shiftX: 5, shiftY: 6 } as const;
const CORE_WORD_COUNT = 7;
const ENTRY_PLANES = 2;
const ROOM_KEYS = 0x1000;
const HALF_VEIL = 0.5;
const FEET = 16;
const FOOT_PARTS = 4;
const LONGEST_FOOT_PX = 24;
const SWIMMING_KINDS: ReadonlySet<number> = new Set([0, 1, 16, 17]);
const PALETTE_WORDS = 256;
const FULL_BRIGHTNESS = 15;

export {
  CORE_WORD_COUNT, CORE_WORDS, ENTRY_PLANES, FEET, FOOT_PARTS, FULL_BRIGHTNESS, HALF_VEIL, LONGEST_FOOT_PX, PALETTE_WORDS, ROOM_KEYS,
  SWIMMING_KINDS,
};
