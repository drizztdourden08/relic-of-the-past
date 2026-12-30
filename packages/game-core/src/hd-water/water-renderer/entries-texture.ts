/* @layer bridge-wasm @kind logic */
import type { ByteTexture } from '../water-field';

const entriesTexture = (gl: WebGL2RenderingContext, { data, width, height }: ByteTexture, texture: WebGLTexture): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, width, height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, data);
};

export { entriesTexture };
