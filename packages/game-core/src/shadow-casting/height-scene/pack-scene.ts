/* @layer bridge-wasm @kind logic */
import type { GroundBase, LightScene, SceneDraft, SceneLamp } from './height-scene.type';
import { FULL_MARK, MARK_CHANNELS, PLAN_CHANNELS, SURFACE_CHANNELS } from './height-scene.constants';

const packScene = (draft: SceneDraft, base: GroundBase, lamps: SceneLamp[]): LightScene => {
  const { width, height } = draft;
  const { heights } = base;
  const cells = width * height;
  const surface = new Float32Array(cells * SURFACE_CHANNELS);
  const plan = new Float32Array(cells * PLAN_CHANNELS);
  const marks = new Uint8Array(cells * MARK_CHANNELS);

  for (let cell = 0, at = 0; cell < cells; cell += 1, at += SURFACE_CHANNELS) {
    const footing = draft.footing[cell] ?? 0, rise = draft.rise[cell] ?? 0;
    const isObject = footing > 0;
    const standing = isObject ? Math.min(height - 1, Math.round(footing)) * width + (cell % width) : cell;
    surface[at] = rise;
    surface[at + 1] = (heights[standing] ?? 0) + rise;
    surface[at + 2] = (isObject ? draft.normalX : base.normalX)[cell] ?? 0;
    surface[at + 3] = (isObject ? draft.normalY : base.normalY)[cell] ?? 0;
    plan[cell * PLAN_CHANNELS] = (heights[cell] ?? 0) + (draft.plan[cell] ?? 0);
    plan[cell * PLAN_CHANNELS + 1] = (draft.planLeaves[cell] ?? 0) / FULL_MARK;
    marks[at] = draft.leaves[cell] ?? 0;
    marks[at + 1] = draft.glow[cell] ?? 0;
    marks[at + 2] = draft.water[cell] ?? 0;
    marks[at + 3] = isObject ? FULL_MARK : 0;
  }
  const groundAt = ({ x, y }: SceneLamp): number =>
    heights[Math.min(height - 1, Math.max(0, Math.round(y))) * width + Math.min(width - 1, Math.max(0, Math.round(x)))] ?? 0;
  return { width, height, surface, plan, marks, lamps: lamps.map((lamp) => ({ ...lamp, height: lamp.height + groundAt(lamp) })) };
};

export { packScene };
