/* @layer bridge-wasm @kind constants */
const PARTS_HEADER = { parts: 0, count: 1, memory: 2, picture: 3, pitch: 4, left: 5, top: 6, calmFlashes: 7, vram: 8 } as const;
const PARTS_HEADER_WORDS = 9;
const PART_BYTES = 12;
const MEMORY_BYTES = 0x20000;
const VRAM_WORDS = 0x8000;
const FLIP_X = 1;
const FLIP_Y = 2;

export { FLIP_X, FLIP_Y, MEMORY_BYTES, PART_BYTES, PARTS_HEADER, PARTS_HEADER_WORDS, VRAM_WORDS };
