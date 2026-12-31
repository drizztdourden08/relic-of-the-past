/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import { ARRIVED_PX, ARRIVED_SECONDS } from './path-guide.constants';
import type { Arrival, ArrivalGoal } from './path-guide.type';

const createArrival = (): Arrival => {
  let goal: ArrivalGoal | null = null;
  let said = '';
  let rested = 0;
  return {
    aim: (next, isSaid) => {
      goal = next;
      rested = 0;
      if (next && isSaid) said = next.key;
    },
    forget: () => {
      goal = null;
      said = '';
    },
    reaches: (feet: RibbonPoint, seconds: number) => {
      if (!goal || goal.key === said) return false;
      const isThere = Math.hypot(feet.x - goal.point.x, feet.y - goal.point.y) <= ARRIVED_PX;
      rested = isThere ? rested + seconds : 0;
      if (rested < ARRIVED_SECONDS) return false;
      said = goal.key;
      return true;
    },
  };
};

export { createArrival };
