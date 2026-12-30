/* @layer bridge-wasm @kind data */
const CORE_WORDS = { data: 0, size: 1, colors: 2, brightness: 3 } as const;
const CORE_WORD_COUNT = 4;
const PALETTE_WORDS = 256;
const FULL_BRIGHTNESS = 15;

export { CORE_WORD_COUNT, CORE_WORDS, FULL_BRIGHTNESS, PALETTE_WORDS };
