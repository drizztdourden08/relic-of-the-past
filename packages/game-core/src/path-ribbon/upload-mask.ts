/* @layer bridge-wasm @kind logic */
import type { MaskPicture } from './ribbon-gl.type';

const uploadMask = (gl: WebGLRenderingContext, { unit, texture, width, height, bytes, isPaired = false }: MaskPicture): void => {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const format = isPaired ? gl.LUMINANCE_ALPHA : gl.LUMINANCE;
  gl.texImage2D(gl.TEXTURE_2D, 0, format, width, height, 0, format, gl.UNSIGNED_BYTE, bytes);
};

export { uploadMask };
