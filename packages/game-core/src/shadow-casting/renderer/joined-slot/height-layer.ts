/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes/create-layer';
import type { Layer } from '../../gl-passes';

const heightLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => {
  const layer = createLayer(gl, width, height);
  gl.bindTexture(gl.TEXTURE_2D, layer.texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
  return layer;
};

export { heightLayer };
