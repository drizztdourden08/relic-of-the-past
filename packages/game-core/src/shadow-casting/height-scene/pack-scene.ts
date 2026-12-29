/* @layer bridge-wasm @kind logic */
import type { GroundBase, LightScene, SceneDraft, SceneLamp } from './height-scene.type';
import { FULL_MARK, MARK_CHANNELS, PLAN_CHANNELS, SURFACE_CHANNELS } from './height-scene.constants';

const valueAt = (values: ArrayLike<number>, cell: number): number => values[cell] ?? 0;

const packSurface = (draft: SceneDraft, base: GroundBase): Float32Array => {
  const { width, height, footing, rise } = draft;
  const surface = new Float32Array(width * height * SURFACE_CHANNELS);
  for (let cell = 0; cell < width * height; cell += 1) {
    const foot = valueAt(footing, cell), up = valueAt(rise, cell), at = cell * SURFACE_CHANNELS;
    const standing = foot > 0 ? Math.min(height - 1, Math.round(foot)) * width + (cell % width) : cell;
    const normals = foot > 0 ? draft : base;
    surface[at] = up;
    surface[at + 1] = valueAt(base.heights, standing) + up;
    surface[at + 2] = valueAt(normals.normalX, cell);
    surface[at + 3] = valueAt(normals.normalY, cell);
  }
  return surface;
};

const packPlan = (draft: SceneDraft, { heights }: GroundBase): Float32Array => {
  const cells = draft.width * draft.height;
  const plan = new Float32Array(cells * PLAN_CHANNELS);
  for (let cell = 0; cell < cells; cell += 1) {
    plan[cell * PLAN_CHANNELS] = valueAt(heights, cell) + valueAt(draft.plan, cell);
    plan[cell * PLAN_CHANNELS + 1] = valueAt(draft.planLeaves, cell) / FULL_MARK;
  }
  return plan;
};

const packMarks = ({ width, height, leaves, glow, water, footing }: SceneDraft): Uint8Array => {
  const marks = new Uint8Array(width * height * MARK_CHANNELS);
  for (let cell = 0, at = 0; cell < width * height; cell += 1, at += MARK_CHANNELS) {
    marks[at] = valueAt(leaves, cell);
    marks[at + 1] = valueAt(glow, cell);
    marks[at + 2] = valueAt(water, cell);
    marks[at + 3] = valueAt(footing, cell) > 0 ? FULL_MARK : 0;
  }
  return marks;
};

const packScene = (draft: SceneDraft, base: GroundBase, lamps: SceneLamp[]): LightScene => {
  const { width, height } = draft;
  const inside = (value: number, size: number): number => Math.min(size - 1, Math.max(0, Math.round(value)));
  const groundAt = ({ x, y }: SceneLamp): number => valueAt(base.heights, inside(y, height) * width + inside(x, width));
  return {
    width, height, surface: packSurface(draft, base), plan: packPlan(draft, base), marks: packMarks(draft),
    lamps: lamps.map((lamp) => ({ ...lamp, height: lamp.height + groundAt(lamp) })),
  };
};

export { packScene };
