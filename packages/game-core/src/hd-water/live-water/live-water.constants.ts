/* @layer bridge-wasm @kind constants */
import type { TileBox } from './live-water.type';

const CORE_WORDS = { data: 0, size: 1, colors: 2, brightness: 3, isVeilHalf: 4, shiftX: 5, shiftY: 6 } as const;
const CORE_WORD_COUNT = 7;
const ENTRY_PLANES = 2;
const BESIDE_WINDOW = 192;
const ROOM_KEYS = 0x1000;
const HALF_VEIL = 0.5;
const PALETTE_WORDS = 256;
const FULL_BRIGHTNESS = 15;
const SHARED_PLACES: ReadonlyMap<number, readonly TileBox[]> = new Map([[0x80, [[32, 0, 64, 32]]]]);

export {
  BESIDE_WINDOW, CORE_WORD_COUNT, CORE_WORDS, ENTRY_PLANES, FULL_BRIGHTNESS, HALF_VEIL, PALETTE_WORDS, ROOM_KEYS, SHARED_PLACES,
};
