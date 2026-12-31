/* @layer bridge-wasm @kind logic */
import { placeDice } from '../../seasons/season-land/place-dice';

const eased = (part: number): number => part * part * (3 - 2 * part);

const driftNoise = (x: number, y: number, size: number, turn: number): number => {
  const across = x / size, down = y / size, col = Math.floor(across), row = Math.floor(down), right = eased(across - col), low = eased(down - row);
  const first = placeDice(col, row, turn), second = placeDice(col + 1, row, turn), third = placeDice(col, row + 1, turn), fourth = placeDice(col + 1, row + 1, turn);
  return first + (second - first) * right + (third - first) * low + (first - second - third + fourth) * right * low;
};

export { driftNoise };
