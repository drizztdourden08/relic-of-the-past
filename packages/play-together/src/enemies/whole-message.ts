/* @layer shared-together @kind logic */
import { byteReader } from './byte-reader';
import { KIND, PART_BYTES, WHOLE_PARTS } from './enemies.constants';
import type { WholePart } from './enemies.type';
import { wordBytes } from './word-bytes';

const wholeMessage = {
  pack: (frame: number, block: Uint8Array): Uint8Array<ArrayBuffer>[] =>
    Array.from({ length: WHOLE_PARTS }, (_, part) => Uint8Array.from([KIND.whole, ...wordBytes(frame), part, ...block.subarray(part * PART_BYTES, (part + 1) * PART_BYTES)])),
  unpack: (bytes: Uint8Array): WholePart | null => {
    const from = byteReader(bytes);
    return from.byte() === KIND.whole ? { frame: from.word(), part: from.byte(), bytes: from.take(bytes.length) } : null;
  },
};

export { wholeMessage };
