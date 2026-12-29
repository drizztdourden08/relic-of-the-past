/* @layer bridge-wasm @kind logic */
import { neighboursOf } from './neighbours-of';

const movingCells = (bodies: readonly (readonly number[])[], depth: Uint8Array, isLight: Uint8Array, size: number): number[] =>
  bodies.flat().filter((at) => {
    if (isLight[at]) return false;
    if ((depth[at] ?? 0) > 1) return true;
    return neighboursOf(at, size).every((beside) => (depth[beside] ?? 0) < 2);
  });

export { movingCells };
