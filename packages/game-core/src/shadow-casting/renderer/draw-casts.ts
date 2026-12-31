/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { drawCast } from './draw-cast';
import type { Renderer } from './renderer-state.type';
import type { CastLight, LightFrame, ShownPlace } from './renderer.type';
import { shadeLayer } from './shade-layer';

const drawCasts = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { light, isFlash }: { light: CastLight; isFlash: boolean }): void => {
  const { gl, layers } = renderer;
  const target = isFlash && layers.casts ? layers.casts : shadeLayer(renderer, layers.casts, frame.view);
  layers.casts = target;
  gl.colorMask(!isFlash, !isFlash, isFlash, !isFlash);
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const part of lightSwitches.figureShadows ? shown : []) for (const cast of part.place.casts) drawCast(renderer, { part, cast, light, frame, target, use: isFlash ? 'channel' : 'sun' });
  gl.colorMask(true, true, true, true);
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawCasts };
