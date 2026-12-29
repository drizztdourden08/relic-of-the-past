/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { Layer } from './gl-pass.type';
import { createLayer } from './create-layer';

const fitLayer = (gl: WebGL2RenderingContext, layer: Layer | null, width: number, height: number): Layer => {
  if (layer?.width === width && layer.height === height) return layer;
  if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
  return createLayer(gl, width, height);
};

export { fitLayer };
