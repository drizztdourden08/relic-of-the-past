/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { drawCast } from './draw-cast';
import { CHANNELS } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { CastPair, LightFrame, ShownPlace } from './renderer.type';
import { shadeLayer } from './shade-layer';

const drawShades = (renderer: Renderer, frame: LightFrame, part: ShownPlace, pairs: readonly CastPair[]): void => {
  const { gl, layers } = renderer;
  layers.shades = shadeLayer(renderer, layers.shades, frame.view);
  layers.moreShades = shadeLayer(renderer, layers.moreShades, frame.view);
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const { cast, channel, light } of lightSwitches.figureShadows ? pairs : []) {
    const own = channel % CHANNELS;
    gl.colorMask(own === 0, own === 1, own === 2, own === 3);
    drawCast(renderer, { part, cast, light, frame, target: channel < CHANNELS ? layers.shades : layers.moreShades, use: 'channel' });
  }
  gl.colorMask(true, true, true, true);
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawShades };
