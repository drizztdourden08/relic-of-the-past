/* @layer bridge-wasm @kind logic */
import { BLUR_FRAG, CAST_FRAG, createPass, LAMPS_FRAG, pictureFrag, ROOM_FRAG, SHADE_HEIGHT_FRAG, SOFTEN_FRAG, SUN_FRAG } from '../gl-passes';
import type { Passes } from './renderer.type';

const createPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Passes | null => {
  const sun = createPass(gl, quad, SUN_FRAG);
  const soften = createPass(gl, quad, SOFTEN_FRAG);
  const shade = createPass(gl, quad, SHADE_HEIGHT_FRAG);
  const lamps = createPass(gl, quad, LAMPS_FRAG);
  const cast = createPass(gl, quad, CAST_FRAG);
  const small = createPass(gl, quad, pictureFrag(true));
  const blur = createPass(gl, quad, BLUR_FRAG);
  const picture = createPass(gl, quad, pictureFrag(false));
  const room = createPass(gl, quad, ROOM_FRAG);
  if (!sun || !soften || !shade || !lamps || !cast) return null;
  return small && blur && picture && room ? { sun, soften, shade, lamps, cast, small, blur, picture, room } : null;
};

export { createPasses };
