/* @layer bridge-wasm @kind logic */
import { LITTLE_FIRE } from './pieces.constants';
import type { Life, Piece, PieceFire } from './pieces.type';

const smokePiece = ({ age, seconds, pick }: Life, { wide, tall, size, lean, isRow, driftAt }: PieceFire): Piece | null => {
  if (isRow || wide < LITTLE_FIRE) return null;
  const up = 0.45 + 0.35 * pick(2) + 0.75 * age, [driftX, driftY] = driftAt(seconds);
  const x = wide * ((pick(1) - 0.5) * 1.7 + 0.5 * Math.sin(age * 3 + pick(3) * 6.28) * age) + lean * up + driftX;
  const across = wide * (0.3 + 0.28 * pick(4)) * (0.7 + 0.7 * age) * Math.sin(Math.PI * Math.min(1, 0.1 + 0.9 * age)) ** 0.5 * size;
  return [x, tall * up * size + driftY * 0.7, across, across * (0.7 + 0.5 * pick(5)), -(1 - age * 0.6), (pick(6) - 0.5) * 1.2, (pick(7) - 0.5) * 0.8];
};

export { smokePiece };
