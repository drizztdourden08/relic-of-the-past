/* @layer bridge-wasm @kind logic */
import type { PartSize } from './figures.type';

const floodFrom = (starts: readonly number[], { width, height }: PartSize, isOpen: (at: number) => boolean): ReadonlySet<number> => {
  const reached = new Set(starts.filter(isOpen));
  for (const at of reached) {
    const x = at % width, beside = [x > 0 ? at - 1 : -1, x < width - 1 ? at + 1 : -1, at - width, at + width];
    for (const other of beside) if (other >= 0 && other < width * height && isOpen(other)) reached.add(other);
  }
  return reached;
};

export { floodFrom };
