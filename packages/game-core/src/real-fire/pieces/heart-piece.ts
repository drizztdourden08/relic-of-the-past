/* @layer bridge-wasm @kind logic */
import { LEAST_ACROSS } from './pieces.constants';
import type { Life, Piece, PieceFire } from './pieces.type';

const heartPiece = ({ age, pick }: Life, { wide, tall, size, lean, isRow }: PieceFire): Piece => {
  const side = (pick(1) - 0.5) * 2, swell = Math.sin(Math.PI * age) ** 2, up = isRow ? 0.2 + 0.2 * age : 0.1 + (0.1 + 0.3 * pick(2)) * age;
  const x = wide * side * (isRow ? 0.7 : 0.42) * (1 - 0.3 * age) + wide * 0.12 * Math.sin(age * 5 + pick(3) * 6.28) + lean * up * up;
  const across = Math.max(LEAST_ACROSS, wide * (isRow ? 0.3 : 0.5 + 0.24 * pick(4))) * (0.55 + 0.45 * swell) * size;
  return [x, tall * up * size, across, Math.max(across, tall * (isRow ? 0.3 : 0.17 + 0.13 * pick(5))) * size, swell * (0.62 + 0.4 * pick(6)), (pick(7) - 0.5) * 0.8, (pick(8) - 0.5) * 0.6];
};

export { heartPiece };
