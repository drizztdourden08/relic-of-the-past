/* @layer bridge-wasm @kind logic */
import { FULL } from './colour-of.constants';

const channel = (word: number, shift: number): number => Math.round((((word >> shift) & FULL) * 255) / FULL);

const colourOf = (palette: Uint8Array, entry: number): readonly [number, number, number] => {
  const word = (palette[entry * 2] ?? 0) | ((palette[entry * 2 + 1] ?? 0) << 8);
  return [channel(word, 0), channel(word, 5), channel(word, 10)];
};

export { colourOf };
