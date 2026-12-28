/* @layer shared-storage @kind logic */
import { PNG_HEADER_BYTES } from './png.constants';
import type { PngChunk, PngHeader } from './png.type';

const HEIGHT_AT = 4;

const DEPTH_AT = 8;

const COLOR_AT = 9;

const INTERLACE_AT = 12;

const pngHeaderOf = (chunks: readonly PngChunk[]): PngHeader | null => {
  const [first] = chunks;
  if (first?.type !== 'IHDR' || first.data.length !== PNG_HEADER_BYTES) return null;
  const { data } = first;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  return {
    width: view.getUint32(0),
    height: view.getUint32(HEIGHT_AT),
    depth: data[DEPTH_AT] ?? 0,
    color: data[COLOR_AT] ?? 0,
    interlace: data[INTERLACE_AT] ?? 0,
  };
};

export { pngHeaderOf };
