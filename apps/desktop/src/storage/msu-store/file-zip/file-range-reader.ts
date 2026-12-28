/* @layer renderer-lib @kind logic */
import type { RangeReader } from '@rotp/hub-contracts';

const fileRangeReader = (file: Blob): RangeReader => ({
  bytes: file.size,
  range: async (start, length) => new Uint8Array(await file.slice(start, start + length).arrayBuffer()),
});

export { fileRangeReader };
