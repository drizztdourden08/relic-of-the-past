/* @layer bridge-wasm @kind logic */
import type { Mover } from '../ground-movers';
import { FASTEST, FLYING_PX, FOOT_LIMIT, LEAST_REACH_PX, PARTS, REACH_SHARE } from './ground-sway.constants';

const wayOf = ({ across, down }: Mover): readonly [x: number, y: number] => {
  const speed = Math.hypot(across, down), share = speed > FASTEST ? FASTEST / speed : 1;
  return [across * share, down * share];
};

const pressLists = (movers: readonly Mover[]): Record<string, Float32Array> => {
  const low = movers.filter(({ height }) => height < FLYING_PX).slice(0, FOOT_LIMIT);
  const feet = new Float32Array(FOOT_LIMIT * PARTS), ways = new Float32Array(FOOT_LIMIT * PARTS);
  feet.set(low.flatMap(({ x, y, height, halfWidth }) => [x, y, Math.max(LEAST_REACH_PX, halfWidth * REACH_SHARE), 0.55 * (1 - height / FLYING_PX)]));
  ways.set(low.flatMap((mover) => [...wayOf(mover), 0, 0]));
  return { u_feet: feet, u_ways: ways };
};

export { pressLists };
