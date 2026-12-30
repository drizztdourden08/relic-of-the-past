/* @layer bridge-wasm @kind logic */
import { stormDice } from '../storm';
import { BOLT_CELL, BOLT_MARGIN, BOLT_ROUNDS, BOLT_SPREAD } from './showers.constants';
import type { Bolt, Shower } from './showers.type';

const boltOf = ({ start, end, boltShare }: Shower, now: number): Bolt | null => {
  const cell = Math.floor(now / BOLT_CELL), round = cell % BOLT_ROUNDS;
  const at = (cell + stormDice(round, 21) * BOLT_SPREAD) * BOLT_CELL;
  if (now < at || at < start + BOLT_MARGIN || at > end - BOLT_MARGIN || stormDice(round, 22) >= boltShare) return null;
  return { round, since: now - at };
};

export { boltOf };
