/* @layer bridge-wasm @kind logic */
import { HIDDEN_SCREENS } from './map-texture.constants';

const fillHidden = (gl: WebGL2RenderingContext, texture: WebGLTexture, hidden: Uint8Array): void => {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, HIDDEN_SCREENS, HIDDEN_SCREENS, 0, gl.RED, gl.UNSIGNED_BYTE, hidden);
};

export { fillHidden };
