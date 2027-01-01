/* @layer bridge-wasm @kind logic */
import type { ShownWater } from '../water-parts';
import { BODY_LIMIT, PARTS, RISING_RADIUS, WHIRL_ID, WHIRL_LIMIT, WHIRL_RADIUS } from './water-life.constants';
import type { Body, WaterLife } from './water-life.type';

const lifeLists = (bodies: readonly Body[], { hasWake }: ShownWater): Omit<WaterLife, 'stamps' | 'footDrops' | 'pushes' | 'wakes' | 'ways'> => {
  const lists = { bodies: new Float32Array(BODY_LIMIT * PARTS), outlines: new Float32Array(BODY_LIMIT * PARTS), whirls: new Float32Array(WHIRL_LIMIT * PARTS) };
  const mirrored = bodies.filter(({ isFlat, isWhirl, isAtWater }) => !isFlat && !isWhirl && (hasWake || !isAtWater)).slice(0, BODY_LIMIT);
  lists.bodies.set(mirrored.flatMap(({ x, foot, sunk, halfWidth, number }) => [x, foot - sunk, halfWidth, number]));
  lists.outlines.set(mirrored.flatMap(({ cast, sunk }) => [cast.top, cast.bottom, cast.height, sunk]));
  const whirls = bodies.filter(({ isWhirl }) => isWhirl).slice(0, WHIRL_LIMIT);
  lists.whirls.set(whirls.flatMap(({ x, foot, cast }) => (cast.id === WHIRL_ID ? [x, (cast.top + cast.bottom + 1) / 2, WHIRL_RADIUS, 0] : [x, foot - RISING_RADIUS / 2, RISING_RADIUS, 0])));
  return lists;
};

export { lifeLists };
