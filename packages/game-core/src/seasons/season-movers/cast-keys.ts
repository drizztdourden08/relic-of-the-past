/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';

const castKeys = (casts: readonly CoreCast[]): readonly string[] => {
  const counts = new Map<string, number>();
  return casts.map(({ kind, id, slot }) => {
    const key = `${kind}-${id}-${slot}`, count = counts.get(key) ?? 0;
    counts.set(key, count + 1);
    return count === 0 ? key : `${key}-${count}`;
  });
};

export { castKeys };
