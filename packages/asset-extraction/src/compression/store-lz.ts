/* @layer shared-asset-extraction @kind logic */
import { END_MARKER } from './lz-decompress/lz-decompress.constants';

const RAW_COPY_LONG = 0xe0;
const RAW_COPY_MAX_BYTES = 1024;

/** Bytes in the cartridge's LZ container as raw copies only, for data the core reads through its decompressor. */
const storeLz = (bytes: Uint8Array): Uint8Array => {
  const out: number[] = [];
  for (let start = 0; start < bytes.length; start += RAW_COPY_MAX_BYTES) {
    const chunk = bytes.subarray(start, start + RAW_COPY_MAX_BYTES);
    const last = chunk.length - 1;
    out.push(RAW_COPY_LONG | (last >> 8), last & 0xff, ...chunk);
  }
  out.push(END_MARKER);
  return Uint8Array.from(out);
};

export { storeLz };
