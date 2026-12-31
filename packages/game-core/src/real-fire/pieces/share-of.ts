/* @layer bridge-wasm @kind logic */
import { HASH } from './pieces.constants';

const shareOf = (step: number, turn: number): number => {
  const value = Math.sin(step * HASH.step + turn * HASH.turn) * HASH.factor;
  return value - Math.floor(value);
};

export { shareOf };
