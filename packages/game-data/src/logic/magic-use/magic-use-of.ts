/* @layer shared-game @kind logic */
import { MAGIC_COSTS } from './magic-use.constants';
import type { MagicLevel, MagicUse } from './magic-use.type';

const magicUseOf = (itemId: string, level: MagicLevel): MagicUse | null => {
  const cost = MAGIC_COSTS[itemId];
  if (!cost) return null;
  const { start, drain } = cost;
  return {
    start: start[level],
    drain: drain ? { amount: drain.amount[level], frames: drain.frames[level] } : null,
  };
};

export { magicUseOf };
