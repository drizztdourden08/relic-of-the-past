/* @layer bridge-wasm @kind logic */
import { SEED } from './flame-sway.constants';

const phaseOf = (name: string): number =>
  Array.from(name).reduce<number>((sum, letter) => (sum * SEED.factor + letter.charCodeAt(0)) % SEED.range, SEED.start) / SEED.range;

export { phaseOf };
