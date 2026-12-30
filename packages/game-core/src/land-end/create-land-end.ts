/* @layer bridge-wasm @kind logic */
import { createPass } from '../shadow-casting/gl-passes';
import { LAND_END_FRAG } from './land-end-frag';
import { shoreList } from './shore-list';
import type { LandEnd } from './land-end.type';

const createLandEnd = (gl: WebGL2RenderingContext, quad: WebGLBuffer): LandEnd | null => {
  const pass = createPass(gl, quad, LAND_END_FRAG);
  return pass && {
    draw: ({ picture, mask, size: { width, height }, world, drawnBox, shores = [], target }) => {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, picture);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      pass.run({
        target, box: [0, 0, width, height], isFlipped: target.framebuffer === null,
        textures: { u_picture: picture, u_mask: mask }, floats: { u_shores: shores.length }, lists: { u_shore: shoreList(shores) }, vectors: { u_frame: [width, height], u_world: world, u_drawn: drawnBox },
      });
      gl.bindTexture(gl.TEXTURE_2D, picture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    },
    dispose: pass.dispose,
  };
};

export { createLandEnd };
