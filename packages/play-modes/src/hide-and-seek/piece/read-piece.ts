/* @layer package @kind logic */
import { paintPiece } from './paint-piece';
import { passThrough } from './pass-through';
import type { DrawnPiece } from './piece-code.type';
import { COLOUR_BYTES, PIECE_HEAD_BYTES, SQUEEZE } from './piece-code.constants';
import { readPieceHead } from './read-piece-head';

const unpacked = async (body: Uint8Array, length: number): Promise<Uint8Array | null> => {
  try {
    const plain = await passThrough(new Uint8Array(body), new DecompressionStream(SQUEEZE), length);
    return plain.length === length ? plain : null;
  } catch {
    return null;
  }
};

const readPiece = async (bytes: Uint8Array): Promise<DrawnPiece | null> => {
  const head = readPieceHead(bytes);
  if (head === null) return null;
  const { round, step, width, height, colours } = head;
  const plain = await unpacked(bytes.subarray(PIECE_HEAD_BYTES), colours * COLOUR_BYTES + width * height);
  const pixels = plain === null ? null : paintPiece(plain, colours);
  return pixels === null ? null : { round, step, width, height, pixels };
};

export { readPiece };
