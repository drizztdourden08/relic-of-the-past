/* @layer bridge-wasm @kind logic */
import { uploadMask } from '../gl-passes';
import { NO_MASK } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame } from './renderer.type';

const uploadFrame = ({ gl, picture, mask }: Renderer, frame: Pick<LightFrame, 'picture' | 'mask'>): void => {
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.picture);
  uploadMask(gl, mask, frame.mask ?? NO_MASK);
};

export { uploadFrame };
