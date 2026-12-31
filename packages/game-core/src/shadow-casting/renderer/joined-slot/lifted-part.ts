/* @layer bridge-wasm @kind logic */
import type { ScenePiece } from '../../height-scene';
import { pieceLift } from '../../height-scene';
import type { Rect } from '../../joined-land';

interface LiftedPart {
  surface: Float32Array;
  plan: Float32Array;
}

const CHANNELS = 4;

const liftedPart = (piece: ScenePiece, { left, top, right, bottom }: Rect): LiftedPart => {
  const { scene: { surface, plan, width } } = piece, across = right - left, part = { surface: new Float32Array(across * (bottom - top) * CHANNELS), plan: new Float32Array(across * (bottom - top) * CHANNELS) };
  for (let row = top; row < bottom; row += 1) {
    const from = (row * width + left) * CHANNELS, to = (row - top) * across * CHANNELS;
    part.surface.set(surface.subarray(from, from + across * CHANNELS), to);
    part.plan.set(plan.subarray(from, from + across * CHANNELS), to);
    for (let col = 0; col < across; col += 1) {
      const lift = pieceLift(piece, left + col, row), at = to + col * CHANNELS;
      if (lift === 0) continue;
      part.surface[at + 1] = (part.surface[at + 1] ?? 0) + lift;
      for (let channel = 0; channel < 3; channel += 1) part.plan[at + channel] = (part.plan[at + channel] ?? 0) + lift;
    }
  }
  return part;
};

export { liftedPart };
