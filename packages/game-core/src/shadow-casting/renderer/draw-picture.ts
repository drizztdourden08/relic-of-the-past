/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../gl-passes';
import { drawSoft } from './draw-soft';
import { pictureInputs } from './picture-inputs';
import type { LightFrame, Renderer, SunLight } from './renderer.type';

const drawPicture = (renderer: Renderer, frame: LightFrame, sun: SunLight): void => {
  const { gl, layers, passes } = renderer;
  const { width, height } = frame.view;
  const inputs = pictureInputs(renderer, frame, sun);
  const box = [0, 0, width, height] as const;
  const small = layers.small = fitLayer(gl, layers.small, Math.round(width), Math.round(height));
  passes.small.run({ ...inputs, target: small, box, floats: { ...inputs.floats, u_zoom: 1 } });
  const { soft, glow } = drawSoft(renderer, small);
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.picture.run({
    ...inputs, target, box, isFlipped: true,
    floats: { ...inputs.floats, u_zoom: target.width / width },
    textures: { ...inputs.textures, u_soft: soft.texture, u_glow: glow.texture },
  });
};

export { drawPicture };
