/* @layer package @kind logic */
import { passThrough } from './pass-through';
import type { DrawnPiece } from './piece-code.type';
import { COLOUR_BYTES, MAX_COLOURS, MAX_SIDE, PIECE_HEAD_BYTES, PIXEL_BYTES, SQUEEZE } from './piece-code.constants';

const widened = async (body: Uint8Array, length: number): Promise<Uint8Array | null> => {
  try {
    return await passThrough(new Uint8Array(body), new DecompressionStream(SQUEEZE), length);
  } catch {
    return null;
  }
};

const readPiece = async (bytes: Uint8Array): Promise<DrawnPiece | null> => {
  if (bytes.length <= PIECE_HEAD_BYTES) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint16(2, true);
  const height = view.getUint16(4, true);
  const count = view.getUint16(6, true);
  if (width === 0 || height === 0 || width > MAX_SIDE || height > MAX_SIDE || count === 0 || count > MAX_COLOURS) return null;
  const marksAt = count * COLOUR_BYTES;
  const length = marksAt + width * height;
  const plain = await widened(bytes.subarray(PIECE_HEAD_BYTES), length);
  if (plain?.length !== length) return null;
  const pixels = new Uint8ClampedArray(width * height * PIXEL_BYTES);
  for (let at = 0; at < width * height; at += 1) {
    const colour = (plain[marksAt + at] ?? 0) * COLOUR_BYTES;
    if (colour >= marksAt) return null;
    pixels.set([plain[colour] ?? 0, plain[colour + 1] ?? 0, plain[colour + 2] ?? 0, 0xff], at * PIXEL_BYTES);
  }
  return { round: view.getUint8(0), step: view.getUint8(1), width, height, pixels };
};

export { readPiece };
