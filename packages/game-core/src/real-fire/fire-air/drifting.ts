/* @layer bridge-wasm @kind logic */
import { TRAIL_MS, TRAIL_POINTS } from './fire-air.constants';

const drifting = (trail: Float32Array) => (seconds: number): readonly [x: number, y: number] => {
  const at = Math.min(TRAIL_POINTS - 1.001, Math.max(0, (seconds * 1000 * (TRAIL_POINTS - 1)) / TRAIL_MS)), low = Math.floor(at), share = at - low;
  const along = (axis: number): number => (trail[low * 2 + axis] ?? 0) * (1 - share) + (trail[low * 2 + 2 + axis] ?? 0) * share;
  return [along(0), -along(1)];
};

export { drifting };
