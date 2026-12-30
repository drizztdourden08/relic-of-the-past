/* @layer bridge-wasm @kind logic */
import { drawCast } from './draw-cast';
import type { Renderer } from './renderer-state.type';
import type { CastLight, LightFrame, ShownPlace } from './renderer.type';
import { shadeLayer } from './shade-layer';

const drawCasts = (renderer: Renderer, { view }: LightFrame, shown: readonly ShownPlace[], { light, into }: { light: CastLight; into: 'casts' | 'flashCasts' }): void => {
  const { gl, layers } = renderer;
  const target = layers[into] = shadeLayer(renderer, layers[into], view);
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const part of shown) for (const cast of part.place.casts) drawCast(renderer, { part, cast, light, view, target, isLamp: false });
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawCasts };
