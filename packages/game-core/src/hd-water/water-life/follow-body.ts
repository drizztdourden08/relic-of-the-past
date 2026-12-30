/* @layer bridge-wasm @kind logic */
import type { Followed } from './follow-body.type';
import { DROP_PX, FORGET_MS, MOVE_MS, RISE_SHARE, SPLASH_SHARE } from './water-life.constants';
import type { Body, BodyPast, LifeFrame, Splash } from './water-life.type';

const splashOf = ({ x, foot, halfWidth, isAtWater, isFlat, isSplash, isWhirl }: Body, past: BodyPast | undefined, { left, top, time }: LifeFrame): Splash | null => {
  if (isSplash && !past) return { kind: 'fall', x: x + left, foot: foot + top, radius: halfWidth * SPLASH_SHARE, start: time };
  if (past && past.isWhirl !== isWhirl) return { kind: 'rise', x: x + left, foot: foot + top, radius: Math.max(halfWidth, past.halfWidth) * RISE_SHARE, start: time };
  if (!past || isFlat || isWhirl || past.isAtWater === isAtWater) return null;
  if (isAtWater && past.height < DROP_PX) return null;
  return { kind: isAtWater ? 'fall' : 'out', x: x + left, foot: foot + top, radius: halfWidth, start: time };
};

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
