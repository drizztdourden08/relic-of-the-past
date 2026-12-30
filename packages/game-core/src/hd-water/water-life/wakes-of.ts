/* @layer bridge-wasm @kind logic */
import { FASTEST, LEAST_WAKE, PARTS, SLOW, WAKE_LIMIT, WAKE_PER_SPEED, WAKE_SHARE } from './water-life.constants';
import type { Followed } from './follow-body.type';
import type { Body, WaterLife } from './water-life.type';

const isPulling = ({ body, past }: { body: Body } & Pick<Followed, 'past'>): boolean =>
  body.isAtWater && !body.isFlat && !body.isWhirl && past.speed > SLOW;

const wakesOf = (moved: readonly ({ body: Body } & Pick<Followed, 'past'>)[]): Pick<WaterLife, 'wakes' | 'ways'> => {
  const lists = { wakes: new Float32Array(WAKE_LIMIT * PARTS), ways: new Float32Array(WAKE_LIMIT * PARTS) };
  const pulling = moved.filter(isPulling).slice(0, WAKE_LIMIT);
  lists.wakes.set(pulling.flatMap(({ body, past }) => [past.x, past.foot - body.sunk, Math.max(LEAST_WAKE, body.halfWidth * WAKE_SHARE), WAKE_PER_SPEED * Math.min(FASTEST, past.speed)]));
  lists.ways.set(pulling.flatMap(({ past }) => [past.way[0], past.way[1], 0, 0]));
  return lists;
};

export { wakesOf };
