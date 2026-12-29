/* @layer bridge-wasm @kind logic */
import type { LivePits } from './map-memory.type';

const ROW_CELLS = 64;

const decodeLivePits = (bytes: Uint8Array): LivePits => (x, y) => {
  const cell = y * ROW_CELLS + x;
  return ((bytes[cell >> 3] ?? 0) & (1 << (cell & 7))) !== 0;
};

export { decodeLivePits };
