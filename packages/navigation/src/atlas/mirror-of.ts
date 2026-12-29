/* @layer bridge-wasm @kind logic */
import { valueAt } from './value-at';
import type { WorldGrid } from './world-grid.type';

const mirrorOf = ({ light, dark }: WorldGrid, count: number, doorsteps: ReadonlySet<number>): Int32Array => {
  const mirror = new Int32Array(count).fill(-1);
  dark.forEach((node, at) => {
    if (node >= 0 && !doorsteps.has(node)) mirror[node] = valueAt(light, at, -1);
  });
  return mirror;
};

export { mirrorOf };
