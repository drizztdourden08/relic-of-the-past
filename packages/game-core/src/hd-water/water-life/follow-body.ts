/* @layer bridge-wasm @kind logic */
import type { Followed } from './follow-body.type';
import { splashOf } from './splash-of';
import { FORGET_MS, MOVE_MS } from './water-life.constants';
import type { Body, BodyPast, LifeFrame } from './water-life.type';

const followBody = (body: Body, known: BodyPast | undefined, frame: LifeFrame): Followed => {
  const { x, foot, cast, isAtWater } = body, { left, top, time } = frame;
  const past = known && time - known.seen < FORGET_MS ? known : undefined;
  const splash = splashOf(body, past, frame), here = { x: x + left, foot: foot + top };
  if (!past) return { splash, past: { ...here, height: cast.height, isAtWater, speed: 0, way: [0, 1], seen: time, halfWidth: body.halfWidth, isWhirl: body.isWhirl, roseAt: 0 } };
  const across = here.x - past.x, down = here.foot - past.foot, far = Math.hypot(across, down), ticks = Math.max(0.5, (time - past.seen) / MOVE_MS);
  const speed = past.speed * 0.7 + far / ticks * 0.3;
  const way = far > 0.4 ? [across / far, down / far] as const : past.way;
  const height = isAtWater ? cast.height : Math.max(cast.height, past.isAtWater ? 0 : past.height);
  return { splash, past: { ...here, height, isAtWater, speed, way, seen: time, halfWidth: body.halfWidth, isWhirl: body.isWhirl, roseAt: splash && splash.kind !== 'fall' ? time : past.roseAt } };
};

export { followBody };
