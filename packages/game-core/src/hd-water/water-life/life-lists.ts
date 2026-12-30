/* @layer bridge-wasm @kind logic */
import { BODY_LIMIT, PARTS, RISING_RADIUS, WHIRL_ID, WHIRL_LIMIT, WHIRL_RADIUS } from './water-life.constants';
import type { Body, WaterLife } from './water-life.type';

const lifeLists = (bodies: readonly Body[]): Omit<WaterLife, 'stamps' | 'pushes' | 'wakes' | 'ways'> => {
  const lists = { bodies: new Float32Array(BODY_LIMIT * PARTS), outlines: new Float32Array(BODY_LIMIT * PARTS), whirls: new Float32Array(WHIRL_LIMIT * PARTS) };
  const mirrored = bodies.filter(({ isFlat, isWhirl }) => !isFlat && !isWhirl).slice(0, BODY_LIMIT);
  lists.bodies.set(mirrored.flatMap(({ x, foot, sunk, halfWidth, number }) => [x, foot - sunk, halfWidth, number]));
  lists.outlines.set(mirrored.flatMap(({ cast, sunk }) => [cast.top, cast.bottom, cast.height, sunk]));
  const whirls = bodies.filter(({ isWhirl }) => isWhirl).slice(0, WHIRL_LIMIT);
  lists.whirls.set(whirls.flatMap(({ x, cast }) => [x, (cast.top + cast.bottom + 1) / 2, cast.id === WHIRL_ID ? WHIRL_RADIUS : RISING_RADIUS, 0]));
  return lists;
};

export { lifeLists };
