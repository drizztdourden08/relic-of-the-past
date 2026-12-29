/* @layer bridge-wasm @kind logic */
import { ROW_CELLS } from './map-memory.constants';
import type { LivePits } from './map-memory.type';

const decodeLivePits = (bytes: Uint8Array): LivePits => (x, y) => {
  const cell = y * ROW_CELLS + x;
  return ((bytes[cell >> 3] ?? 0) & (1 << (cell & 7))) !== 0;
};

export { decodeLivePits };
