/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';

const emptyNumbers = (gl: WebGL2RenderingContext, { width, height, isWide }: { width: number; height: number; isWide: boolean }, known: WebGLTexture = createTexture(gl, gl.NEAREST)): WebGLTexture => {
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, known);
  gl.texImage2D(gl.TEXTURE_2D, 0, isWide ? gl.RGBA8UI : gl.R8UI, width, height, 0, isWide ? gl.RGBA_INTEGER : gl.RED_INTEGER, gl.UNSIGNED_BYTE, null);
  return known;
};

export { emptyNumbers };
