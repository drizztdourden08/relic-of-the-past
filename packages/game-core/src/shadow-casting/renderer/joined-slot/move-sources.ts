/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot, JoinedSources } from './joined-slot.type';
import { moved } from './moved';

const moveSources = (gl: WebGL2RenderingContext, slot: JoinedSlot, sources: JoinedSources, shift: readonly [number, number]): JoinedSources => {
  const { surface, plan, marksAndLand, tint, marks, glass, added } = sources;
  const heights = (layer: Layer): Layer => moved(gl, slot, { layer, sort: 'heights' }, shift);
  const colors = (layer: Layer, halves = 1): Layer => moved(gl, slot, { layer, sort: 'colors', halves }, shift), whole = (layer: Layer | null): Layer | null => layer && colors(layer);
  if (marks) return { surface: heights(surface), plan: heights(plan), marksAndLand, tint, marks: whole(marks), glass: whole(glass), added: whole(added) };
  return { surface: heights(surface), plan: heights(plan), marksAndLand: colors(marksAndLand, 2), tint: colors(tint), marks, glass, added };
};

export { moveSources };
