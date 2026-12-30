/* @layer bridge-wasm @kind logic */
import { destroyFBO } from '../../webgl/gl-helpers';
import type { Layer } from './gl-pass.type';
import { createFineLayer } from './create-fine-layer';
import { createLayer } from './create-layer';

const fitLayer = (gl: WebGL2RenderingContext, layer: Layer | null, width: number, height: number, isFine = false): Layer => {
  if (layer?.width === width && layer.height === height) return layer;
  if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
  return isFine ? createFineLayer(gl, width, height) : createLayer(gl, width, height);
};

export { fitLayer };
