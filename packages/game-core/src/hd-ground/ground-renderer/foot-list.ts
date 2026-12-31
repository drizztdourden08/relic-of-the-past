/* @layer bridge-wasm @kind logic */
import { FOOT_ROWS, NO_ROW, PARTS } from './ground-renderer.constants';

const footList = (rows: readonly number[]): Float32Array => {
  const list = new Float32Array(FOOT_ROWS * PARTS).fill(NO_ROW);
  for (const [at, row] of rows.slice(0, FOOT_ROWS - 1).entries()) list[(at + 1) * PARTS] = row;
  return list;
};

export { footList };
