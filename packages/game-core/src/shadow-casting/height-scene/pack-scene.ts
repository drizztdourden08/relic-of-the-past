/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneDraft, SceneLamp } from './height-scene.type';
import { MARK_CHANNELS, PLAN_CHANNELS, SURFACE_CHANNELS } from './height-scene.constants';
import { unitNormal } from './unit-normal';

const packScene = (draft: SceneDraft, lamps: SceneLamp[]): LightScene => {
  const { width, height, ground } = draft;
  const cells = width * height;
  const surface = new Float32Array(cells * SURFACE_CHANNELS);
  const plan = new Float32Array(cells * PLAN_CHANNELS);
  const marks = new Uint8Array(cells * MARK_CHANNELS);
  const levelAt = (x: number, y: number): number =>
    ground[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))] ?? 0;

  for (let cell = 0; cell < cells; cell += 1) {
    const x = cell % width, y = Math.floor(cell / width);
    const rise = draft.rise[cell] ?? 0;
    const isObject = (draft.footing[cell] ?? 0) > 0;
    const base = isObject ? levelAt(x, Math.round(draft.footing[cell] ?? 0)) : ground[cell] ?? 0;
    const slope = unitNormal((levelAt(x - 1, y) - levelAt(x + 1, y)) / 2, (levelAt(x, y - 1) - levelAt(x, y + 1)) / 2, 1);
    surface[cell * SURFACE_CHANNELS] = rise;
    surface[cell * SURFACE_CHANNELS + 1] = base + rise;
    surface[cell * SURFACE_CHANNELS + 2] = isObject ? draft.normalX[cell] ?? 0 : slope.normalX;
    surface[cell * SURFACE_CHANNELS + 3] = isObject ? draft.normalY[cell] ?? 0 : slope.normalY;
    plan[cell * PLAN_CHANNELS] = (ground[cell] ?? 0) + (draft.plan[cell] ?? 0);
    plan[cell * PLAN_CHANNELS + 1] = (draft.planLeaves[cell] ?? 0) / 255;
    marks[cell * MARK_CHANNELS] = draft.leaves[cell] ?? 0;
    marks[cell * MARK_CHANNELS + 1] = draft.glow[cell] ?? 0;
    marks[cell * MARK_CHANNELS + 2] = draft.water[cell] ?? 0;
    marks[cell * MARK_CHANNELS + 3] = isObject ? 255 : 0;
  }
  const standing = lamps.map((lamp) => ({ ...lamp, height: lamp.height + levelAt(Math.round(lamp.x), Math.round(lamp.y)) }));
  return { width, height, surface, plan, marks, lamps: standing };
};

export { packScene };
