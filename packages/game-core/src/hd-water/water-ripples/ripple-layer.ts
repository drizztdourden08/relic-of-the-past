/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { RIPPLE_COLS, RIPPLE_ROWS } from './water-ripples.constants';

const rippleLayer = (gl: WebGL2RenderingContext): Layer | null => {
  const texture = createTexture(gl), framebuffer = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, RIPPLE_COLS, RIPPLE_ROWS, 0, gl.RGBA, gl.HALF_FLOAT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  const isUsable = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.clearColor(0, 0, 0, 0);
  if (isUsable) gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return isUsable ? { framebuffer, texture, width: RIPPLE_COLS, height: RIPPLE_ROWS } : null;
};

export { rippleLayer };
