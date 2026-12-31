/* @layer bridge-wasm @kind logic */
import type { CorrectedTiles } from '../area-tiles';
import { CORRECTED, CORRECTED_BYTES } from './core-frame.constants';

const correctedAt = (heap: Uint8Array, pointer: number): CorrectedTiles | null => {
  if (!pointer) return null;
  const record = new Int32Array(heap.buffer, heap.byteOffset + pointer, Object.keys(CORRECTED).length);
  const at = (name: keyof typeof CORRECTED): number => record[CORRECTED[name]] ?? 0;
  const pictures = (from: number): Uint8Array => heap.subarray(from, from + CORRECTED_BYTES);
  return { places: new Uint16Array(heap.buffer, heap.byteOffset + at('places'), at('count') * 2), drawn: pictures(at('drawn')), bare: pictures(at('bare')) };
};

export { correctedAt };
