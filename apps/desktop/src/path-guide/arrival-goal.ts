/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import { USED_STEPS } from './path-guide.constants';
import type { ArrivalGoal, PathLeg } from './path-guide.type';
import { pointOf } from './point-of';

const arrivalGoal = ({ cells, step, hiddenAt, hasWork, trick }: PathLeg, origin: RibbonPoint, target: string): ArrivalGoal | null => {
  const last = cells.at(-1);
  const isUsed = step !== null && USED_STEPS.has(step);
  if (!last || !isUsed || hiddenAt !== null || hasWork || trick !== null) return null;
  return { key: [target, step, last.floor, last.row, last.column].join(':'), point: pointOf(last, origin) };
};

export { arrivalGoal };
