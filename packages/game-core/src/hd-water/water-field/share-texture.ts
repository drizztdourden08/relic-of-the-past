/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { ByteTexture } from './water-field.type';

const shareTexture = (gl: WebGL2RenderingContext, { data, width, height }: ByteTexture): WebGLTexture => {
  const texture = createTexture(gl);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, width, height, 0, gl.RED, gl.UNSIGNED_BYTE, data);
  return texture;
};

export { shareTexture };
