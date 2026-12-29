/* @layer bridge-wasm @kind logic */
import { createFBO } from '../../webgl/gl-helpers';
import type { Layer } from './gl-pass.type';

const createLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => {
  const { framebuffer, texture } = createFBO(gl, width, height);
  return { framebuffer, texture, width, height };
};

export { createLayer };
