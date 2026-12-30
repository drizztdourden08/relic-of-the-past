/* @layer bridge-wasm @kind logic */
import { NO_MASK } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame } from './renderer.type';

const uploadFrame = ({ gl, picture, mask }: Renderer, frame: LightFrame): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.picture);
  const { data, width, height } = frame.mask ?? NO_MASK;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, mask);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, width, height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, data);
};

export { uploadFrame };
