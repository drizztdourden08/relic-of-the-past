/* @layer bridge-wasm @kind logic */
import type { InkPair, Pairs } from './ground-surfaces.type';

const createPairs = (from: readonly InkPair[] = []): Pairs => {
  const list: InkPair[] = [...from], known = new Map(from.map(([own, other], at) => [`${own}/${other}`, at]));
  return {
    list,
    numberOf: (own, other) => {
      const key = `${own}/${other}`, found = known.get(key) ?? list.length;
      if (found === list.length) list.push([own, other]);
      known.set(key, found);
      return found;
    },
  };
};

export { createPairs };
