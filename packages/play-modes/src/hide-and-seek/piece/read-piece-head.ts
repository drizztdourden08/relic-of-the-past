/* @layer package @kind logic */
import type { PieceHead } from './piece-code.type';
import { MAX_COLOURS, MAX_SIDE, PIECE_HEAD_BYTES } from './piece-code.constants';

const isWithin = (value: number, max: number): boolean => value > 0 && value <= max;

const readPieceHead = (bytes: Uint8Array): PieceHead | null => {
  if (bytes.length <= PIECE_HEAD_BYTES) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint16(2, true);
  const height = view.getUint16(4, true);
  const colours = view.getUint16(6, true);
  if (!isWithin(width, MAX_SIDE) || !isWithin(height, MAX_SIDE) || !isWithin(colours, MAX_COLOURS)) return null;
  return { round: view.getUint8(0), step: view.getUint8(1), width, height, colours };
};

export { readPieceHead };
