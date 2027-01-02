/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { fitLayer } from '../gl-passes';
import { clearLayer } from './clear-layer';
import { drawCast } from './draw-cast';
import { placeScissor } from './place-scissor';
import type { Renderer } from './renderer-state.type';
import type { CastLight, LightFrame, ShownPlace } from './renderer.type';

const drawTints = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], light: CastLight): void => {
  const { gl, layers, passes } = renderer;
  const { view } = frame;
  const target = layers.tints = clearLayer(gl, fitLayer(gl, layers.tints, Math.round(view.width), Math.round(view.height)), [0, 0, 0, 0]);
  for (const part of shown) {
    const { slot: { layers: { tint } }, scene, place } = part;
    const scissor = placeScissor(part, frame, target, false);
    if (!tint || !scissor) continue;
    passes.tintView.run({
      target, scissor, box: [0, 0, view.width, view.height],
      textures: { u_tint: tint.texture }, vectors: { u_view: [place.left, place.top], u_size: [scene.width, scene.height] },
    });
  }
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  for (const part of lightSwitches.figureShadows ? shown : []) for (const cast of part.place.casts.filter(({ isHidden }) => !isHidden)) drawCast(renderer, { part, cast, light, frame, target, use: 'tint' });
  gl.disable(gl.BLEND);
  gl.blendEquation(gl.FUNC_ADD);
};

export { drawTints };
