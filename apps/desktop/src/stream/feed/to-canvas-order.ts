/* @layer renderer-app @kind logic */
import { BYTES_PER_PIXEL } from '@rotp/stream-views';
import { ALPHA_FULL, BLUE_SHIFT, GREEN_MASK, LOW_BYTE } from '../stream.constants';

const aligned = (bytes: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer> =>
  (bytes.byteOffset % BYTES_PER_PIXEL === 0 ? bytes : bytes.slice());

const toCanvasOrder = (bytes: Uint8Array<ArrayBuffer>): Uint8ClampedArray<ArrayBuffer> => {
  const own = aligned(bytes);
  const words = new Uint32Array(own.buffer, own.byteOffset, own.byteLength / BYTES_PER_PIXEL);
  for (let at = 0; at < words.length; at += 1) {
    const word = words[at] ?? 0;
    words[at] = (ALPHA_FULL | ((word & LOW_BYTE) << BLUE_SHIFT) | (word & GREEN_MASK) | ((word >>> BLUE_SHIFT) & LOW_BYTE)) >>> 0;
  }
  return new Uint8ClampedArray(own.buffer, own.byteOffset, own.byteLength);
};

export { toCanvasOrder };
