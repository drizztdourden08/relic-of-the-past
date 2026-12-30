/* @layer bridge-wasm @kind logic */
import { besides } from './besides';
import type { FloorBorder } from './room-scene.type';

const widestBorder = (cells: readonly number[], partOf: Int16Array, part: number): FloorBorder | null => {
  const lengths = new Map<number, number>();
  for (const cell of cells.flatMap(besides)) {
    const next = partOf[cell] ?? -1;
    if (next >= 0 && next < part) lengths.set(next, (lengths.get(next) ?? 0) + 1);
  }
  const widest = [...lengths].sort((one, other) => other[1] - one[1])[0];
  return widest ? { part: widest[0], length: widest[1] } : null;
};

export { widestBorder };
