/* @layer bridge-wasm @kind logic */
import { ROOMS_PER_NUMBER } from './puddles.constants';
import type { PuddleInputs } from './puddles.type';

const sizeIn = ({ vectors: { u_puddleRooms: [left = 0, top = 0, cols = 0, rows = 0] }, lists: { u_puddles: list } }: PuddleInputs, col: number, row: number): number => {
  if (col < left || row < top || col >= left + cols || row >= top + rows) return 0;
  const room = (row - top) * cols + col - left;
  return Math.floor((list[Math.floor(room / ROOMS_PER_NUMBER)] ?? 0) / 4 ** (room % ROOMS_PER_NUMBER)) % 4;
};

export { sizeIn };
