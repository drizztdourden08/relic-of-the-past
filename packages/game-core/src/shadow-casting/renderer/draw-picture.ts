/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import type { GlPass, PassTarget } from '../gl-passes';
import { drawSoft } from './draw-soft';
import { pictureInputs } from './picture-inputs';
import { LIT_SCALE } from './renderer.constants';
import { placeScissor } from './place-scissor';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, PictureLight, ShownPlace } from './renderer.type';
import { setCrossing } from './set-crossing';

const drawPicture = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], light: PictureLight): void => {
  const { gl, layers, passes } = renderer;
  const { width, height } = frame.view;
  const small = layers.small = fitLayer(gl, layers.small, Math.round(width), Math.round(height));
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const parts = shown.map((part) => ({ part, inputs: pictureInputs(renderer, frame, part, light) }));
  const draw = (pass: GlPass, to: PassTarget, isFlipped: boolean, textures: Record<string, WebGLTexture>): void => {
    for (const [at, { part, inputs }] of parts.entries()) {
      const scissor = at === 0 ? undefined : placeScissor(part, frame, to, isFlipped);
      if (scissor === null) continue;
      setCrossing(gl, at === 0 ? 1 : part.share);
      pass.run({
        ...inputs, target: to, isFlipped, scissor, box: [0, 0, width, height],
        floats: { ...inputs.floats, u_zoom: to.width / width }, textures: { ...inputs.textures, ...textures },
      });
    }
    setCrossing(gl, 1);
  };
  draw(passes.small, small, false, {});
  if (passes.lit) draw(passes.lit, layers.lit = fitLayer(gl, layers.lit, Math.round(width * LIT_SCALE), Math.round(height * LIT_SCALE)), false, {});
  const { soft, glow } = drawSoft(renderer, small);
  draw(passes.picture, target, true, { u_soft: soft.texture, u_glow: glow.texture });
};

export { drawPicture };
