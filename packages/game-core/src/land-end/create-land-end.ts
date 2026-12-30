/* @layer bridge-wasm @kind logic */
import { createPass } from '../shadow-casting/gl-passes';
import { LAND_END_FRAG } from './land-end-frag';
import type { LandEnd } from './land-end.type';

const createLandEnd = (gl: WebGL2RenderingContext, quad: WebGLBuffer): LandEnd | null => {
  const pass = createPass(gl, quad, LAND_END_FRAG);
  return pass && {
    draw: ({ picture, mask, size: { width, height }, world, drawnBox, target }) => pass.run({
      target, box: [0, 0, width, height], isFlipped: target.framebuffer === null,
      textures: { u_picture: picture, u_mask: mask }, vectors: { u_frame: [width, height], u_world: world, u_drawn: drawnBox },
    }),
    dispose: pass.dispose,
  };
};

export { createLandEnd };
