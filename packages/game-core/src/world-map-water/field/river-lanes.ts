/* @layer bridge-wasm @kind logic */
import { LANE_COUNT } from '../world-map-water.constants';

const slopeAt = (values: Uint8Array | Uint16Array, at: number, step: number): number => {
  const [before, here, after] = [values[at - step] ?? 0, values[at] ?? 0, values[at + step] ?? 0];
  const clean = (value: number): number => (Math.abs(value - here) > 8 ? here : value);
  return clean(after) - clean(before);
};

const riverLanes = (course: Uint16Array, depth: Uint8Array, size: number): Uint8Array =>
  depth.map((deep, at) => {
    if (deep === 0) return 0;
    const cross = slopeAt(course, at, 1) * slopeAt(depth, at, size) - slopeAt(course, at, size) * slopeAt(depth, at, 1);
    return Math.min(deep, LANE_COUNT / 2 - 1) * 2 + (cross > 0 ? 1 : 0);
  });

export { riverLanes };
