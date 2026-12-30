/* @layer bridge-wasm @kind logic */
import {
  BLUR_FRAG, CAST_FRAG, createPass, LAMPS_FRAG, LIVE_FRAG, pictureFrag, ROOM_FRAG, SHADE_HEIGHT_FRAG, SOFTEN_FRAG, SUN_FRAG, TINT_FRAG,
} from '../gl-passes';
import type { Passes } from './renderer.type';

const createPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer, hasAir: boolean): Passes | null => {
  const sun = createPass(gl, quad, SUN_FRAG);
  const soften = createPass(gl, quad, SOFTEN_FRAG);
  const shade = createPass(gl, quad, SHADE_HEIGHT_FRAG);
  const lamps = createPass(gl, quad, LAMPS_FRAG);
  const tint = createPass(gl, quad, TINT_FRAG);
  const cast = createPass(gl, quad, CAST_FRAG);
  const small = createPass(gl, quad, pictureFrag('small'));
  const blur = createPass(gl, quad, BLUR_FRAG);
  const picture = createPass(gl, quad, pictureFrag('final'));
  const room = createPass(gl, quad, ROOM_FRAG);
  const lit = hasAir ? createPass(gl, quad, pictureFrag('light')) : null;
  const live = createPass(gl, quad, LIVE_FRAG);
  if (!sun || !soften || !shade || !lamps || !cast || !live || !tint) return null;
  return small && blur && picture && room ? { sun, soften, shade, lamps, cast, small, blur, picture, room, live, lit, tint } : null;
};

export { createPasses };
