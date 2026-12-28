/* @layer renderer-hud @kind logic */
import { LANE_FROM, LANE_SPAN } from './leader-points.constants';
import type { Leader, PadFit } from './leader-points.type';

const goesDown = ({ start, level }: Leader): boolean => level > start.y;

const inwardFirst = (a: Leader, b: Leader): number => (goesDown(a) ? a.start.y - b.start.y : b.start.y - a.start.y);

const leaderLane = (leader: Leader, leaders: readonly Leader[], fit: PadFit): number => {
  const group = leaders
    .filter((one) => one.toRight === leader.toRight && goesDown(one) === goesDown(leader))
    .sort(inwardFirst);
  const rank = group.findIndex(({ id }) => id === leader.id);
  const edge = leader.toRight ? fit.right : fit.left;
  const room = leader.start.x - edge;
  return edge + room * (LANE_FROM + (LANE_SPAN * (rank + 0.5)) / group.length);
};

export { leaderLane };
