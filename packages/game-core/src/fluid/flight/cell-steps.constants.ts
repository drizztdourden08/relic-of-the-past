/* @layer bridge-wasm @kind constants */
import { CELL_PX, CELLS } from './flight.constants';

const WAYS: readonly (readonly [right: number, down: number])[] = [
  [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2],
];
const CELL_STEPS: readonly (readonly [offset: number, length: number])[] = WAYS.map(([right, down]) => [down * CELLS + right, Math.hypot(right, down) * CELL_PX]);

export { CELL_STEPS };
