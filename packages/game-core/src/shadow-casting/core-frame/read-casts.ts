/* @layer bridge-wasm @kind logic */
import { CAST_FIELDS } from './core-frame.constants';
import type { CoreCast } from './core-frame.type';

const readCasts = (heap: Uint8Array, pointer: number, count: number): CoreCast[] => {
  const words = new Int16Array(heap.buffer, heap.byteOffset + pointer, count * CAST_FIELDS);
  return Array.from({ length: count }, (_, at) => {
    const [kind = 0, id = 0, slot = 0, height = 0, left = 0, right = 0, top = 0, bottom = 0, ground = 0, ovalLeft = 0, ovalRight = 0] =
      words.subarray(at * CAST_FIELDS, (at + 1) * CAST_FIELDS);
    return { kind, id, slot, height, left, right, top, bottom, ground, ovalLeft, ovalRight };
  });
};

export { readCasts };
