/* @layer bridge-wasm @kind logic */
import type { Life, PieceKind } from './pieces.type';
import { shareOf } from './share-of';

const lifeOf = (slot: number, seed: number, { seconds: [least, most], rest }: PieceKind, time: number): Life | null => {
  const own = seed * 91.7 + slot * 7.13, round = least + (most - least) * shareOf(slot + 1, own);
  const at = time / round + shareOf(slot + 2, own) * 50, turn = Math.floor(at), pick = (one: number): number => shareOf(turn * 0.731 + one * 3.17, own + one);
  const share = 1 - rest * pick(11), age = (at - turn) / share;
  return age < 1 ? { age, seconds: age * share * round, pick } : null;
};

const livesOf = (kind: PieceKind, seed: number, time: number): (Life | null)[] =>
  Array.from({ length: kind.count }, (_, one) => lifeOf(kind.first + one, seed, kind, time));

export { livesOf };
