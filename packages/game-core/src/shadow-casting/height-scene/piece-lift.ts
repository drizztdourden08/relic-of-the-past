/* @layer bridge-wasm @kind logic */
import { LEAST_RAMP, LONGEST_RAMP, RAMP_SHARE } from './height-scene.constants';
import type { ScenePiece } from './scene-piece.type';

const near = (side: Float32Array | null, along: number, away: number): number => {
  const lift = side?.[along] ?? 0;
  if (lift === 0 || away >= LONGEST_RAMP) return 0;
  const ramp = Math.min(LONGEST_RAMP, Math.max(LEAST_RAMP, Math.abs(lift) * RAMP_SHARE));
  if (away >= ramp) return 0;
  const left = 1 - away / ramp;
  return lift * left * left * (3 - 2 * left);
};

const pieceLift = ({ lift, sides: { left, right, top, bottom }, scene: { width, height } }: ScenePiece, x: number, y: number): number =>
  lift + near(left, y, x) + near(right, y, width - 1 - x) + near(top, x, y) + near(bottom, x, height - 1 - y);

export { pieceLift };
