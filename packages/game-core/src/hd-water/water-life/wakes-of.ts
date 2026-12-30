/* @layer bridge-wasm @kind logic */
import { FASTEST, LEAST_WAKE, PARTS, SLOW, WAKE_LIMIT, WAKE_PER_SPEED, WAKE_SHARE } from './water-life.constants';
import type { Followed } from './follow-body.type';
import { throughWater } from './through-water';
import type { Body, LifeFrame, WaterLife } from './water-life.type';

const wakesOf = (moved: readonly ({ body: Body } & Pick<Followed, 'past'>)[], places: LifeFrame['places']): Pick<WaterLife, 'wakes' | 'ways'> => {
  const lists = { wakes: new Float32Array(WAKE_LIMIT * PARTS), ways: new Float32Array(WAKE_LIMIT * PARTS) };
  const pulling = moved.filter(({ body }) => body.isAtWater && !body.isFlat && !body.isWhirl)
    .map(({ body, past }) => ({ body, past, ...throughWater(past, places) })).filter(({ speed }) => speed > SLOW).slice(0, WAKE_LIMIT);
  lists.wakes.set(pulling.flatMap(({ body, past, speed }) => [past.x, past.foot - body.sunk, Math.max(LEAST_WAKE, body.halfWidth * WAKE_SHARE), WAKE_PER_SPEED * Math.min(FASTEST, speed)]));
  lists.ways.set(pulling.flatMap(({ way }) => [way[0], way[1], 0, 0]));
  return lists;
};

export { wakesOf };
