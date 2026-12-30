/* @layer bridge-wasm @kind logic */
import { doorLamp } from './door-lamp';
import type { GroundBase, LightScene, SceneDraft, SceneLamp } from './height-scene.type';
import { FEET_MARKS, FULL_MARK, MARK_CHANNELS, NO_CROWN, PLAN_CHANNELS, SURFACE_CHANNELS } from './height-scene.constants';

const valueAt = (values: ArrayLike<number>, cell: number): number => values[cell] ?? 0;

const packSurface = (draft: SceneDraft, base: GroundBase): Float32Array => {
  const { width, height, footing, rise } = draft;
  const surface = new Float32Array(width * height * SURFACE_CHANNELS);
  for (let cell = 0; cell < width * height; cell += 1) {
    const foot = valueAt(footing, cell), up = valueAt(rise, cell), at = cell * SURFACE_CHANNELS;
    const standing = foot > 0 ? Math.min(height - 1, Math.round(foot)) * width + (cell % width) : cell;
    const normals = foot > 0 ? draft : base;
    surface[at] = foot > 0 ? up : -valueAt(base.faces ?? [], cell);
    surface[at + 1] = valueAt(base.heights, standing) + up;
    surface[at + 2] = valueAt(normals.normalX, cell);
    surface[at + 3] = valueAt(normals.normalY, cell);
  }
  return surface;
};

const hangLevel = (draft: SceneDraft, cell: number, level: number): number => {
  const above = valueAt(draft.hangAbove, cell);
  return Number.isNaN(above) ? level : above;
};

const packPlan = (draft: SceneDraft, { plan: ground, heights }: GroundBase): Float32Array => {
  const cells = draft.width * draft.height;
  const plan = new Float32Array(cells * PLAN_CHANNELS);
  for (let cell = 0; cell < cells; cell += 1) {
    const level = valueAt(ground, cell), top = valueAt(draft.hangTo, cell), at = cell * PLAN_CHANNELS;
    const object = valueAt(draft.plan, cell), hung = hangLevel(draft, cell, level);
    plan[at] = object > 0 ? Math.max(level, valueAt(heights, cell) + object) : level;
    plan[at + 1] = hung + (top > 0 ? valueAt(draft.hangFrom, cell) : NO_CROWN);
    plan[at + 2] = hung + (top > 0 ? top : NO_CROWN);
    plan[at + 3] = valueAt(top > 0 ? draft.hangLeaves : draft.planLeaves, cell) / FULL_MARK;
  }
  return plan;
};

const glowOrFeet = ({ glow, feet, footing }: SceneDraft, cell: number): number => {
  const shine = valueAt(glow, cell);
  if (shine > 0) return FEET_MARKS + 1 + Math.round((shine * (FULL_MARK - FEET_MARKS - 1)) / FULL_MARK);
  return valueAt(footing, cell) > 0 ? 0 : Math.round((valueAt(feet, cell) * FEET_MARKS) / FULL_MARK);
};

const packMarks = (draft: SceneDraft): Uint8Array => {
  const { width, height, leaves, water, sky } = draft;
  const marks = new Uint8Array(width * height * MARK_CHANNELS);
  for (let cell = 0, at = 0; cell < width * height; cell += 1, at += MARK_CHANNELS) {
    marks[at] = valueAt(leaves, cell);
    marks[at + 1] = glowOrFeet(draft, cell);
    marks[at + 2] = valueAt(water, cell);
    marks[at + 3] = valueAt(sky, cell);
  }
  return marks;
};

const highestOf = (plan: Float32Array): number => {
  let highest = 0;
  for (let at = 0; at < plan.length; at += PLAN_CHANNELS) highest = Math.max(highest, valueAt(plan, at), valueAt(plan, at + 2));
  return highest;
};

const packScene = (draft: SceneDraft, base: GroundBase, lamps: SceneLamp[]): LightScene => {
  const { width, height } = draft, plan = packPlan(draft, base);
  const inside = (value: number, size: number): number => Math.min(size - 1, Math.max(0, Math.round(value)));
  const groundAt = ({ x, y }: SceneLamp): number => valueAt(base.heights, inside(y, height) * width + inside(x, width));
  return {
    width, height, surface: packSurface(draft, base), plan, highest: highestOf(plan), land: null, marks: packMarks(draft), tint: draft.tint, panes: null, windows: [], glass: null, added: null,
    lamps: lamps.map((lamp) => (lamp.isDoor ? doorLamp(lamp, draft, base) : { ...lamp, height: lamp.height + groundAt(lamp) })),
  };
};

export { packScene };
