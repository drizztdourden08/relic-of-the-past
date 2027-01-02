/* @layer bridge-wasm @kind logic */
import { createLayer } from './create-layer';
import type { Layer } from './gl-pass.type';
import { makeFine } from './make-fine';

const createFineLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => {
  const layer = createLayer(gl, width, height);
  const isFine = gl.getExtension('EXT_color_buffer_float') ?? gl.getExtension('EXT_color_buffer_half_float');
  return isFine ? makeFine(gl, layer) : layer;
};

export { createFineLayer };
