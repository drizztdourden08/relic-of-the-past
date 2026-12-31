/* @layer bridge-wasm @kind logic */
import { createLayer, movedLayer } from '../../gl-passes';
import type { Layer } from '../../gl-passes';
import { heightLayer } from './height-layer';
import type { JoinedSlot, JoinedSources } from './joined-slot.type';

const moveSources = (gl: WebGL2RenderingContext, { spares }: JoinedSlot, sources: JoinedSources, [across, down]: readonly [number, number]): JoinedSources => {
  const { surface, plan, marksAndLand, tint, marks, glass, added } = sources;
  const heights = (layer: Layer): Layer => movedLayer(gl, spares, { layer, sort: 'heights', across, down, create: () => heightLayer(gl, layer.width, layer.height) });
  const colors = (layer: Layer, half: number): Layer => movedLayer(gl, spares, { layer, sort: 'colors', across, down, half, create: () => createLayer(gl, layer.width, layer.height) });
  const whole = (layer: Layer | null): Layer | null => layer && colors(layer, layer.height);
  if (marks) return { surface: heights(surface), plan: heights(plan), marksAndLand, tint, marks: whole(marks), glass: whole(glass), added: whole(added) };
  return { surface: heights(surface), plan: heights(plan), marksAndLand: colors(marksAndLand, marksAndLand.height / 2), tint: colors(tint, tint.height), marks, glass, added };
};

export { moveSources };
