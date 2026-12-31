/* @layer renderer-lib @kind logic */
import type { HiddenWay } from '@rotp/navigation';
import type { PathLeg } from './path-guide.type';
import { quarterOf } from './quarter-of';

const keepSecret = (leg: PathLeg, secret: HiddenWay | null): PathLeg => {
  const goal = leg.cells.at(-1);
  if (secret === null || leg.end !== 'check' || !goal) return leg;
  const into = leg.cells.findIndex((spot) => quarterOf(spot) === quarterOf(goal));
  if (leg.hiddenAt !== null && leg.hiddenAt <= into) return leg;
  return { ...leg, hiddenAt: into, hiddenBy: secret, isGoalHidden: true };
};

export { keepSecret };
