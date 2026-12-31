/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import type { LeafLand } from '../leaf-land';
import type { LandTextures } from './leaf-paint.type';

const landTextures = (gl: WebGL2RenderingContext, { width, height, foot, over }: LeafLand): LandTextures => {
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const feet = createTexture(gl, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16UI, width, height, 0, gl.RED_INTEGER, gl.UNSIGNED_SHORT, foot);
  const heights = createTexture(gl, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8UI, width, height, 0, gl.RED_INTEGER, gl.UNSIGNED_BYTE, over);
  return { foot: feet, over: heights };
};

export { landTextures };
