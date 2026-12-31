/* @layer bridge-wasm @kind logic */
import { LEAST_ACROSS } from './pieces.constants';
import type { Life, Piece, PieceFire } from './pieces.type';

const swell = (age: number): number => Math.min(1, age / 0.2) ** 0.6 * (1 - age) ** 0.5;

const bodyPiece = ({ age, seconds, pick }: Life, { wide, tall, size, lean, isRow, driftAt }: PieceFire): Piece => {
  const side = (pick(1) - 0.5) * 2, spread = isRow ? 0.8 : 0.72, middle = 1 - 0.5 * Math.abs(side);
  const reach = isRow ? 0.35 + 0.65 * pick(2) : (0.2 + 0.72 * pick(2)) * middle, up = 0.06 + reach * age ** 1.1;
  const curl = Math.sin(age * 4.2 + pick(3) * 6.28) * (isRow ? 0.12 : 0.34) * age, [driftX] = driftAt(seconds * 0.5);
  const x = wide * (side * spread * (1 - (isRow ? 0.1 : 0.55) * age) + curl) + lean * up * up + driftX * 0.4;
  const across = Math.max(LEAST_ACROSS, wide * (isRow ? 0.24 : (0.33 + 0.3 * pick(4)) * (1 - 0.4 * up))) * swell(age) * size;
  return [x, tall * up * size, across, across * (1.15 + 1.35 * age + 0.5 * pick(5)), (1.06 - 0.55 * age) * (isRow ? 0.95 : 0.46 + 0.46 * pick(6) ** 1.5), curl * 1.1 - side * 0.35 * age, (pick(7) - 0.5) * 0.7];
};

export { bodyPiece };
