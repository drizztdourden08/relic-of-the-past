/* @layer bridge-wasm @kind logic */
import { LITTLE_FIRE } from './pieces.constants';
import type { Life, PieceFire, Spark } from './pieces.type';

const sparkPiece = ({ age, seconds, pick }: Life, { wide, tall, size, isRow, driftAt }: PieceFire): Spark | null => {
  if (isRow || (wide < LITTLE_FIRE && pick(12) > 0.35)) return null;
  const rise = 1 - (1 - age) ** 1.7, [driftX, driftY] = driftAt(seconds);
  const x = wide * ((pick(1) - 0.5) * 1.2 + (pick(2) - 0.5) * 2.4 * rise + 0.25 * Math.sin(age * 9 + pick(3) * 6.28)) + driftX;
  const y = tall * (0.3 + 0.35 * pick(4) + (0.45 + 0.75 * pick(5)) * rise) + driftY;
  const blink = 0.75 + 0.25 * Math.sin(seconds * 21 + pick(6) * 6.28);
  return [x, y * size, (0.24 + 0.4 * pick(7) ** 2) * size, (0.45 + 0.55 * pick(8)) * (1 - age ** 3) * blink];
};

export { sparkPiece };
