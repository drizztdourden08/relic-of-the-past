/* @layer bridge-wasm @kind logic */
import { CAST_FIELDS } from './core-frame.constants';
import type { CoreCast } from './core-frame.type';

const readCasts = (heap: Uint8Array, pointer: number, count: number): CoreCast[] => {
  const words = new Int16Array(heap.buffer, heap.byteOffset + pointer, count * CAST_FIELDS);
  return Array.from({ length: count }, (_, at) => {
    const field = (place: number): number => words[at * CAST_FIELDS + place] ?? 0;
    return {
      kind: field(0), id: field(1), slot: field(2), height: field(3), left: field(4), right: field(5), top: field(6), bottom: field(7),
      ground: field(8), ovalLeft: field(9), ovalRight: field(10), isUnder: field(11) !== 0, isHidden: field(12) !== 0,
    };
  });
};

export { readCasts };
