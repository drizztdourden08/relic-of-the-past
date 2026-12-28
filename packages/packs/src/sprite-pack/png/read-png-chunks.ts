/* @layer shared-storage @kind logic */
import { PNG_CHUNK_FRAME, PNG_MARK } from './png.constants';
import type { PngChunk } from './png.type';

const TYPE_AT = 4;

const DATA_AT = 8;

const readPngChunks = (bytes: Uint8Array): PngChunk[] | null => {
  if (PNG_MARK.some((mark, at) => bytes[at] !== mark)) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const chunks: PngChunk[] = [];
  let at = PNG_MARK.length;
  while (at + PNG_CHUNK_FRAME <= bytes.length) {
    const length = view.getUint32(at);
    const end = at + PNG_CHUNK_FRAME + length;
    if (end > bytes.length) return null;
    const type = String.fromCharCode(...bytes.subarray(at + TYPE_AT, at + DATA_AT));
    chunks.push({ type, data: bytes.subarray(at + DATA_AT, at + DATA_AT + length) });
    if (type === 'IEND') return chunks;
    at = end;
  }
  return null;
};

export { readPngChunks };
