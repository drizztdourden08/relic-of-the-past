/* @layer bridge-wasm @kind logic */
import { SMOOTH_PX } from './joined-land.constants';

const smoothAlong = (values: Float32Array): Float32Array => {
  const smooth = new Float32Array(values.length), count = SMOOTH_PX * 2 + 1;
  const at = (index: number): number => values[Math.min(values.length - 1, Math.max(0, index))] ?? 0;
  let sum = 0;
  for (let index = -SMOOTH_PX; index <= SMOOTH_PX; index += 1) sum += at(index);
  for (let index = 0; index < values.length; index += 1) {
    smooth[index] = sum / count;
    sum += at(index + SMOOTH_PX + 1) - at(index - SMOOTH_PX);
  }
  return smooth;
};

export { smoothAlong };
