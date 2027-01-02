/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import { USED_STEPS } from './path-guide.constants';
import type { ArrivalGoal, PathLeg } from './path-guide.type';
import { pointOf } from './point-of';

const keyStop = ({ cells, key, hiddenAt, workAt }: PathLeg): Pick<ArrivalGoal, 'step'> & { at: number } | null => {
  if (!key || key.at === 0 || [hiddenAt, workAt].some((at) => at !== null && at <= key.at)) return null;
  return { at: Math.min(key.at, cells.length) - 1, step: key.kind };
};

const usedStop = ({ cells, step, hiddenAt, hasWork, trick }: PathLeg): ReturnType<typeof keyStop> => {
  const isUsed = step !== null && USED_STEPS.has(step);
  return isUsed && hiddenAt === null && !hasWork && trick === null ? { at: cells.length - 1, step } : null;
};

const arrivalGoal = (leg: PathLeg, origin: RibbonPoint, target: string): ArrivalGoal | null => {
  const stop = keyStop(leg) ?? usedStop(leg);
  const spot = stop ? leg.cells[stop.at] : undefined;
  if (!stop || !spot) return null;
  const { step } = stop;
  return { key: [target, step, spot.floor, spot.row, spot.column].join(':'), point: pointOf(spot, origin), step };
};

export { arrivalGoal };
