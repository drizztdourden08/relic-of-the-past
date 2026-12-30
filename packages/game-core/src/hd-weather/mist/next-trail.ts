/* @layer bridge-wasm @kind logic */
import { LINK_FOOT, TRAIL_MS, TRAIL_POINTS, TRAIL_STEP_PX } from './mist.constants';
import type { Trail } from './mist.type';

const nextTrail = (before: Trail, link: readonly [x: number, y: number], passed: number): Trail => {
  const here = { x: link[0] + LINK_FOOT.x, y: link[1] + LINK_FOOT.y, left: 1 };
  const kept = before.slice(1).map((point) => ({ ...point, left: point.left - passed / TRAIL_MS })).filter(({ left }) => left > 0);
  const last = kept[0], isFar = !last || Math.hypot(last.x - here.x, last.y - here.y) > TRAIL_STEP_PX;
  return [here, ...(isFar ? [here] : []), ...kept].slice(0, TRAIL_POINTS);
};

export { nextTrail };
