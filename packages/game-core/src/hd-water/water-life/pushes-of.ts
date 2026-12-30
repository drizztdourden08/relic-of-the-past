/* @layer bridge-wasm @kind logic */
import {
  BLAST_GROWTH_PX, BLAST_PUSH, FALL_PUSH, FASTEST, OUT_PUSH, PUSH_PER_SPEED, SLOW, STOP_PUSH, THROWN,
} from './water-life.constants';
import type { Body, BodyPast, Push, Splash } from './water-life.type';

interface Moved {
  body: Body;
  before: BodyPast | undefined;
  past: BodyPast;
  splash: Splash | null;
}

const amountOf = ({ body, before, past, splash }: Moved): number => {
  if (splash) return splash.kind === 'fall' ? FALL_PUSH : OUT_PUSH;
  if (!body.isAtWater || body.isFlat) return 0;
  if (body.cast.kind === THROWN && before && past.halfWidth - before.halfWidth > BLAST_GROWTH_PX) return BLAST_PUSH;
  if (before && before.speed > 1 && past.speed <= 1) return STOP_PUSH;
  return past.speed > SLOW ? -PUSH_PER_SPEED * Math.min(FASTEST, past.speed) : 0;
};

const pushesOf = (moved: Moved): Push[] => {
  const amount = amountOf(moved), { past, body } = moved;
  return amount === 0 ? [] : [[past.x, past.foot - body.sunk, Math.max(4, body.halfWidth * 0.8), amount]];
};

export { pushesOf };
