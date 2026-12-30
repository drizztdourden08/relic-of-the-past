/* @layer bridge-wasm @kind logic */
import {
  BLAST_GROWTH_PX, BLAST_PUSH, FALL_PUSH, OUT_PUSH, RISE_PUSH, STOP_PUSH, THROWN,
} from './water-life.constants';
import type { Moved } from './pushes-of.type';
import type { Push } from './water-life.type';

const isBlast = ({ body, before, past }: Moved): boolean =>
  body.cast.kind === THROWN && before !== undefined && past.halfWidth - before.halfWidth > BLAST_GROWTH_PX;

const SPLASH_PUSHES = { fall: FALL_PUSH, out: OUT_PUSH, rise: RISE_PUSH } as const;

const hasStopped = ({ before, past }: Moved): boolean => before !== undefined && before.speed > 1 && past.speed <= 1;

const amountOf = (moved: Moved): number => {
  const { body, splash } = moved;
  if (splash) return SPLASH_PUSHES[splash.kind];
  if (!body.isAtWater || body.isFlat) return 0;
  if (isBlast(moved)) return BLAST_PUSH;
  return hasStopped(moved) ? STOP_PUSH : 0;
};

const pushesOf = (moved: Moved): Push[] => {
  const amount = amountOf(moved), { past, body } = moved;
  return amount === 0 ? [] : [[past.x, past.foot - body.sunk, Math.max(4, body.halfWidth * 0.8), amount]];
};

export { pushesOf };
