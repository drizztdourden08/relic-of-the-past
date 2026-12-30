/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { ByteTexture } from './water-field.type';

const numberTexture = (gl: WebGL2RenderingContext, { data, width, height }: ByteTexture, known: WebGLTexture | null = null): WebGLTexture => {
  const texture = known ?? createTexture(gl, gl.NEAREST);
  const isWide = data instanceof Uint16Array;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, isWide ? gl.R16UI : gl.R8UI, width, height, 0, gl.RED_INTEGER, isWide ? gl.UNSIGNED_SHORT : gl.UNSIGNED_BYTE, data);
  return texture;
};

export { numberTexture };
