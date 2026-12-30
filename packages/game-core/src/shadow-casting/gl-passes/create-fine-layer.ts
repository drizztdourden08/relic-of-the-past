/* @layer bridge-wasm @kind logic */
import { createLayer } from './create-layer';
import type { Layer } from './gl-pass.type';

const createFineLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => {
  const layer = createLayer(gl, width, height);
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return layer;
  gl.bindTexture(gl.TEXTURE_2D, layer.texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
  return layer;
};

export { createFineLayer };
