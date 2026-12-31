/* @layer bridge-wasm @kind logic */
import { fiveBit } from './five-bit';
import type { FiveBitColor } from './ground-renderer.type';

const colorsOf = (palette: Uint16Array, inks: readonly number[]): FiveBitColor[] => inks.map((ink) => fiveBit.of(palette[ink] ?? 0));

export { colorsOf };
