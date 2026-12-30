/* @layer renderer-lib @kind logic */
import type { HiddenWay } from '@rotp/navigation';
import { QUARTER_CELLS } from './goal-secret.constants';
import type { PathLeg, PathSpot } from './path-guide.type';

const quarterOf = ({ row, column }: PathSpot): string => `${Math.floor(row / QUARTER_CELLS)},${Math.floor(column / QUARTER_CELLS)}`;

const keepSecret = (leg: PathLeg, secret: HiddenWay | null): PathLeg => {
  const goal = leg.cells.at(-1);
  if (secret === null || leg.end !== 'check' || !goal) return leg;
  const into = leg.cells.findIndex((spot) => quarterOf(spot) === quarterOf(goal));
  if (leg.hiddenAt !== null && leg.hiddenAt <= into) return leg;
  return { ...leg, hiddenAt: into, hiddenBy: secret, isGoalHidden: true };
};

export { keepSecret };
