/* @layer bridge-wasm @kind logic */
import { SPEEDS } from './wind.constants';

const speedOf = (strength: number): number => {
  const at = Math.min(SPEEDS.length - 1, Math.max(0, strength)), low = Math.floor(at), here = SPEEDS[low] ?? 0;
  return here + ((SPEEDS[low + 1] ?? here) - here) * (at - low);
};

export { speedOf };
