/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../real-fire.constants';
import type { FlameTile } from '../real-fire.type';

const flameTile = (word: number, col: number, row: number): FlameTile => ({
  number: word & 0x3ff, x: col * TILE_PX, y: row * TILE_PX, isMirrored: (word & 0x4000) !== 0, isFlipped: (word & 0x8000) !== 0, palette: word >> 10 & 7,
});

export { flameTile };
