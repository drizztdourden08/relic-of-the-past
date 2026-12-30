/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import { createFineLayer } from './create-fine-layer';
import type { Layer } from './gl-pass.type';

const fitFineLayer = (gl: WebGL2RenderingContext, layer: Layer | null, width: number, height: number): Layer => {
  if (layer?.width === width && layer.height === height) return layer;
  if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
  return createFineLayer(gl, width, height);
};

export { fitFineLayer };
