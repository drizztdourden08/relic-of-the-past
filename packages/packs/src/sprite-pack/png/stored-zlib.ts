/* @layer shared-storage @kind logic */
import { ADLER_MOD, STORED_BLOCK_MAX, ZLIB_STORED_HEAD, ZLIB_TAIL_BYTES } from './png.constants';

const BLOCK_HEAD = 5;

const adler32 = (bytes: Uint8Array): number => {
  let low = 1;
  let high = 0;
  for (const byte of bytes) {
    low = (low + byte) % ADLER_MOD;
    high = (high + low) % ADLER_MOD;
  }
  return ((high << 16) | low) >>> 0;
};

const storedZlib = (bytes: Uint8Array): Uint8Array => {
  const blocks = Math.max(1, Math.ceil(bytes.length / STORED_BLOCK_MAX));
  const out = new Uint8Array(ZLIB_STORED_HEAD.length + blocks * BLOCK_HEAD + bytes.length + ZLIB_TAIL_BYTES);
  const view = new DataView(out.buffer);
  out.set(ZLIB_STORED_HEAD, 0);
  let at = ZLIB_STORED_HEAD.length;
  for (let block = 0; block < blocks; block += 1) {
    const part = bytes.subarray(block * STORED_BLOCK_MAX, (block + 1) * STORED_BLOCK_MAX);
    out[at] = block === blocks - 1 ? 1 : 0;
    view.setUint16(at + 1, part.length, true);
    view.setUint16(at + 3, ~part.length & 0xffff, true);
    out.set(part, at + BLOCK_HEAD);
    at += BLOCK_HEAD + part.length;
  }
  view.setUint32(at, adler32(bytes));
  return out;
};

export { storedZlib };
