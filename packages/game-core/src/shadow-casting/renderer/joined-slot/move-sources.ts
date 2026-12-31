/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes/create-layer';
import { heightLayer } from './height-layer';
import type { JoinedSlot, JoinedSources } from './joined-slot.type';
import { movedLayer } from './moved-layer';

const moveSources = (gl: WebGL2RenderingContext, { spares }: JoinedSlot, { surface, plan, marksAndLand, tint }: JoinedSources, [across, down]: readonly [number, number]): JoinedSources => {
  const heights = (layer: JoinedSources['surface']) => movedLayer(gl, spares, { layer, sort: 'heights', across, down, create: () => heightLayer(gl, layer.width, layer.height) });
  const colors = (layer: JoinedSources['surface'], half: number) => movedLayer(gl, spares, { layer, sort: 'colors', across, down, half, create: () => createLayer(gl, layer.width, layer.height) });
  return { surface: heights(surface), plan: heights(plan), marksAndLand: colors(marksAndLand, marksAndLand.height / 2), tint: colors(tint, tint.height) };
};

export { moveSources };
