/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { Living } from './ground-renderer.type';

const closeLiving = (gl: WebGL2RenderingContext, { tuft, high, press, layer }: Living): void => {
  for (const part of [tuft, high, press]) part.dispose();
  if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
};

export { closeLiving };
