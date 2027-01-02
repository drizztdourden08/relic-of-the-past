/* @layer bridge-wasm @kind logic */
import type { Layer } from './gl-pass.type';

const makeFine = (gl: WebGL2RenderingContext, layer: Layer): Layer => {
  gl.bindTexture(gl.TEXTURE_2D, layer.texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, layer.width, layer.height, 0, gl.RGBA, gl.HALF_FLOAT, null);
  return layer;
};

export { makeFine };
