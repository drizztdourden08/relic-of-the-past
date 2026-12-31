/* @layer bridge-wasm @kind logic */
import type { OnNeed } from './gl-helpers.type';

const onNeed = <T>(make: () => T): OnNeed<T> => {
  let made: T | null = null;
  return {
    get: () => {
      made ??= make();
      return made;
    },
    known: () => made,
  };
};

export { onNeed };
