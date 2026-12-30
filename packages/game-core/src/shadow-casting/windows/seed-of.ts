/* @layer bridge-wasm @kind logic */
import { HASH } from './windows.constants';

const seedOf = (text: string): number => {
  let hash: number = HASH.start;
  for (const letter of text) hash = Math.imul(hash ^ (letter.codePointAt(0) ?? 0), HASH.prime);
  return hash >>> 0;
};

export { seedOf };
