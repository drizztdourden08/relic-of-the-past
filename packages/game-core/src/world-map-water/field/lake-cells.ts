/* @layer bridge-wasm @kind logic */
import { LAKE } from '../world-map-water.constants';
import type { WaterBodies, WaterGround } from '../world-map-water.type';
import { isRound } from './is-round';
import { spreadRegion } from './spread-region';

const lakeCells = (bodies: WaterBodies, { depth, water, size }: WaterGround, falls: ReadonlySet<number>): Set<number> => {
  const middles = bodies.flat().filter((at) => (depth[at] ?? 0) >= LAKE.depth);
  const lakes = spreadRegion(middles, water, size, LAKE.depth + 2);
  const isPond = (body: readonly number[]): boolean =>
    body.length < LAKE.pondCells && isRound(body, size) && !body.some((at) => falls.has(at));
  const isLake = (body: readonly number[]): boolean => body.filter((at) => lakes.has(at)).length > body.length * LAKE.share;
  const whole = bodies.slice(1).filter((body) => isPond(body) || isLake(body));
  return new Set([...lakes, ...whole.flat()]);
};

export { lakeCells };
