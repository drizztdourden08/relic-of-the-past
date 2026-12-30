/* @layer bridge-wasm @kind logic */
import type { Layer } from '../gl-passes';

const clearLayer = (gl: WebGL2RenderingContext, layer: Layer, [red, green, blue, alpha]: readonly [number, number, number, number]): Layer => {
  gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
  gl.clearColor(red, green, blue, alpha);
  gl.clear(gl.COLOR_BUFFER_BIT);
  return layer;
};

export { clearLayer };
