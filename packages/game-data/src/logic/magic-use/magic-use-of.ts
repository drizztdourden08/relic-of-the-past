/* @layer shared-game @kind logic */
import { MAGIC_COSTS, QUARTER_LEVEL } from './magic-use.constants';
import type { MagicLevel, MagicUse } from './magic-use.type';

const magicUseOf = (itemId: string, level: MagicLevel, isTrueQuarter = false): MagicUse | null => {
  const cost = MAGIC_COSTS[itemId];
  if (!cost) return null;
  const { start, drain, trueQuarter } = cost;
  if (isTrueQuarter && level === QUARTER_LEVEL && trueQuarter) return trueQuarter;
  return {
    start: start[level],
    drain: drain ? { amount: drain.amount[level], frames: drain.frames[level] } : null,
  };
};

export { magicUseOf };
