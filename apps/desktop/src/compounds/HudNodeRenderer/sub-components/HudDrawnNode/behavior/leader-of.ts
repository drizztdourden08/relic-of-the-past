/* @layer renderer-hud @kind logic */
import type { LinePoint } from '../HudDrawnNode.type';
import { leaderLevel } from './leader-level';
import type { Leader, LeaderRoute } from './leader-points.type';

const leaderOf = ({ rect, spot, others, fit, id }: LeaderRoute): Leader => {
  const toRight = rect.x + rect.w / 2 > (fit.left + fit.right) / 2;
  const level = leaderLevel(spot, toRight, others);
  const side = toRight ? 1 : -1;
  const isStraight = level === spot.y;
  const tip: LinePoint = isStraight
    ? { x: spot.x + side * spot.r, y: spot.y }
    : { x: spot.x, y: spot.y + Math.sign(level - spot.y) * spot.r };
  return {
    id,
    toRight,
    start: { x: toRight ? rect.x : rect.x + rect.w, y: rect.y + rect.h / 2 },
    end: { x: fit.x + tip.x * fit.unit, y: fit.y + tip.y * fit.unit },
    level: fit.y + level * fit.unit,
  };
};

export { leaderOf };
