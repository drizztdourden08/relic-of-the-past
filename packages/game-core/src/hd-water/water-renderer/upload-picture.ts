/* @layer bridge-wasm @kind logic */
import type { PlainPicture } from '../../shadow-casting/renderer';

const uploadPicture = (gl: WebGL2RenderingContext, texture: WebGLTexture, picture: HTMLCanvasElement | PlainPicture): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  if ('data' in picture) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, picture.width, picture.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, picture.data);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
};

export { uploadPicture };
