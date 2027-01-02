/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { halfOf } from './half-of';
import { PLAN_CHANNELS } from './height-scene.constants';
import type { LightScene, SceneHalves } from './height-scene.type';

const halvesAround = ({ halves, width }: LightScene, now: Pick<LightScene, 'surface' | 'plan'>, cells: readonly number[]): SceneHalves | null => {
  if (!halves) return null;
  const out = { surface: halves.surface.slice(), plan: halves.plan.slice() }, cols = width / TILE_PX, length = TILE_PX * PLAN_CHANNELS;
  for (const cell of cells) {
    for (let row = 0; row < TILE_PX; row += 1) {
      const from = ((Math.floor(cell / cols) * TILE_PX + row) * width + (cell % cols) * TILE_PX) * PLAN_CHANNELS;
      out.surface.set(halfOf(now.surface.subarray(from, from + length)), from);
      out.plan.set(halfOf(now.plan.subarray(from, from + length)), from);
    }
  }
  return out;
};

export { halvesAround };
