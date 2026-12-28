/* @layer renderer-hud @kind logic */
import type { LinePoint } from '../HudDrawnNode.type';
import { leaderExit } from './leader-exit';
import type { Leader, LeaderRoute } from './leader-points.type';

const leaderOf = ({ rect, spot, others, fit, id }: LeaderRoute): Leader => {
  const toRight = rect.x + rect.w / 2 > (fit.left + fit.right) / 2;
  const side = toRight ? 1 : -1;
  const start: LinePoint = { x: toRight ? rect.x : rect.x + rect.w, y: rect.y + rect.h / 2 };
  const toward = start.y < fit.y + spot.y * fit.unit ? -1 : 1;
  const { x, level } = leaderExit(spot, { side, toward }, others);
  const drop = Math.sqrt(spot.r ** 2 - (x - spot.x) ** 2);
  const tip: LinePoint = level === spot.y
    ? { x: spot.x + side * spot.r, y: spot.y }
    : { x, y: spot.y + Math.sign(level - spot.y) * drop };
  return {
    id,
    toRight,
    start,
    end: { x: fit.x + tip.x * fit.unit, y: fit.y + tip.y * fit.unit },
    level: fit.y + level * fit.unit,
  };
};

export { leaderOf };
