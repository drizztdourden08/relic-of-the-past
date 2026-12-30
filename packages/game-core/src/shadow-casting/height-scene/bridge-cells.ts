/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../../shadow-casting-types';

const bridgeCells = (bridges: readonly CellBox[], cols: number): number[] =>
  bridges.flatMap(({ x, y, width, height }) => Array.from({ length: width * height }, (_, at) => (y + Math.floor(at / width)) * cols + x + (at % width)));

export { bridgeCells };
