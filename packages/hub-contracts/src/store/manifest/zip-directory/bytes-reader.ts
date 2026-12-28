/* @layer shared-store @kind logic */
import type { RangeReader } from '../range-reader.type';

const bytesReader = (bytes: Uint8Array): RangeReader => ({
  bytes: bytes.length,
  range: (start, length) => Promise.resolve(bytes.subarray(start, start + length)),
});

export { bytesReader };
