/* @layer bridge-wasm @kind logic */
import type { SceneLamp } from '../../height-scene';
import type { SeenRoom } from './joined-rooms.type';
import { HALF_PX } from './joined-rooms.constants';

const lampApertureShare = (seen: SeenRoom, { x, y, radius }: SceneLamp): number => {
  const reach = (left: number, top: number, right: number, bottom: number): number => {
    const dx = Math.max(left - x, 0, x - right), dy = Math.max(top - y, 0, y - bottom);
    return Math.max(0, 1 - (dx * dx + dy * dy) / (radius * radius));
  };
  if (!seen.isPlayed) {
    const { left, top, right, bottom } = seen.part, [ox, oy] = seen.home;
    return right > left && bottom > top ? reach(left - ox, top - oy, right - ox, bottom - oy) : 0;
  }
  let best = 0;
  for (const left of [0, HALF_PX]) for (const top of [0, HALF_PX]) {
    best = Math.max(best, seen.shareAt(left, top) * reach(left, top, left + HALF_PX, top + HALF_PX));
  }
  return best;
};

export { lampApertureShare };
