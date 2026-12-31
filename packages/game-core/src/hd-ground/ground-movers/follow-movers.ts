/* @layer bridge-wasm @kind logic */
import type { CoreCast } from '../../shadow-casting/core-frame';
import { footOf } from './foot-of';
import { hasOwnOval } from './has-own-oval';
import { FORGET_MS, FRESH_SHARE, LONGEST_WAY_PX, PICTURE_MS, THIN_PX, WIDE_PX } from './ground-movers.constants';
import type { FollowMovers, Mover, MoverFrame, PastMover } from './ground-movers.type';

const placeOf = (cast: CoreCast, { left, top }: MoverFrame): Mover => {
  const { kind, id, slot, height, ovalLeft, ovalRight } = cast;
  const hasOval = hasOwnOval(cast), from = hasOval ? ovalLeft : cast.left, to = hasOval ? ovalRight : cast.right;
  return {
    key: `${kind}/${id}/${slot}`, x: left + (from + to + 1) / 2, y: top + footOf(cast), height, across: 0, down: 0,
    halfWidth: Math.min(WIDE_PX, Math.max(THIN_PX, (to - from + 1) / 2)),
  };
};

const createFollowMovers = (): FollowMovers => {
  const pasts = new Map<string, PastMover>();
  const follow = (now: Mover, time: number): Mover => {
    const past = pasts.get(now.key), ticks = past ? Math.max(1, (time - past.seen) / PICTURE_MS) : 1;
    const across = past ? (now.x - past.x) / ticks : 0, down = past ? (now.y - past.y) / ticks : 0;
    const hasJumped = !past || time - past.seen > FORGET_MS || Math.hypot(now.x - past.x, now.y - past.y) > LONGEST_WAY_PX;
    const moved = hasJumped ? now : { ...now, across: past.across + (across - past.across) * FRESH_SHARE, down: past.down + (down - past.down) * FRESH_SHARE };
    pasts.set(now.key, { ...moved, seen: time });
    return moved;
  };
  return (frame) => {
    for (const [key, { seen }] of pasts) if (frame.time - seen > FORGET_MS) pasts.delete(key);
    return frame.casts.filter(({ left, right }) => right >= left).map((cast) => follow(placeOf(cast, frame), frame.time));
  };
};

export { createFollowMovers };
