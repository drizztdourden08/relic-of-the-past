/* @layer bridge-wasm @kind logic */
import type { MaskPicture } from './ribbon-gl.type';

const uploadMask = (gl: WebGLRenderingContext, { unit, texture, width, height, bytes }: MaskPicture): void => {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, width, height, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, bytes);
};

export { uploadMask };
