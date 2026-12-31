/* @layer bridge-wasm @kind logic */
import { LEAST_ACROSS, LITTLE_FIRE } from './pieces.constants';
import type { Life, Piece, PieceFire } from './pieces.type';

const wispPiece = ({ age, seconds, pick }: Life, { wide, tall, size, lean, isRow, driftAt }: PieceFire): Piece | null => {
  if (isRow || (wide < LITTLE_FIRE && pick(12) > 0.4)) return null;
  const side = (pick(1) - 0.5) * 2, isBeside = pick(8) < 0.45, from = isBeside ? 0.12 + 0.3 * pick(2) : 0.42 + 0.22 * pick(2);
  const up = from + (0.3 + 0.42 * pick(3)) * age, [driftX, driftY] = driftAt(seconds);
  const x = wide * (side * (isBeside ? 0.85 + 0.55 * age : 0.35) + 0.4 * Math.sin(age * 5 + pick(4) * 6.28) * age) + lean * up * up + driftX * 0.7;
  const across = Math.max(LEAST_ACROSS * 0.8, wide * (0.17 + 0.2 * pick(5))) * Math.sin(Math.PI * Math.min(1, 0.12 + age * 0.88)) ** 0.7 * size;
  const heat = (1.2 - 0.6 * age) * (0.66 + 0.5 * pick(6));
  return [x, tall * up * size + driftY * 0.5, across, across * (1.7 + 1.3 * pick(7)), heat, (pick(9) - 0.5) * 1.5 + side * age * 0.9, (pick(10) < 0.5 ? -1 : 1) * (0.4 + 0.7 * pick(13))];
};

export { wispPiece };
