/* @layer package @kind logic */
import type { Spot } from './place.type';

const lastGoodGround = (last: Spot | null, now: Spot, isReachable: boolean): Spot | null => (
  now.place.firm && isReachable ? now : last
);

export { lastGoodGround };
