/* @layer bridge-wasm @kind logic */
import type { RawInventoryState } from './inventory.type';

const bottlesOf = ({ bottle1, bottle2, bottle3, bottle4 }: RawInventoryState): number =>
  [bottle1, bottle2, bottle3, bottle4].filter((content) => content > 0).length;

export { bottlesOf };
