/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { CLASS_FRAG, DISTANCE_FRAG, FALL_FRAG, FALL_SPREAD_FRAG, FIELD_FRAG, HEIGHT_FRAG, JOIN_FRAG, MIRROR_FADE_FRAG, MIRROR_FRAG, SPREAD_FRAG } from '../water-shaders';
import type { FieldPasses } from './water-field.type';

const createFieldPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): FieldPasses | null => {
  const classes = createPass(gl, quad, CLASS_FRAG);
  const join = createPass(gl, quad, JOIN_FRAG);
  const distance = createPass(gl, quad, DISTANCE_FRAG);
  const spread = createPass(gl, quad, SPREAD_FRAG);
  const field = createPass(gl, quad, FIELD_FRAG);
  const heights = createPass(gl, quad, HEIGHT_FRAG);
  const mirror = createPass(gl, quad, MIRROR_FRAG);
  const fade = createPass(gl, quad, MIRROR_FADE_FRAG);
  const falls = createPass(gl, quad, FALL_FRAG), pools = createPass(gl, quad, FALL_SPREAD_FRAG);
  if (!heights || !mirror || !fade || !falls || !pools) return null;
  return classes && join && distance && spread && field ? { classes, join, distance, spread, field, heights, mirror, fade, falls, pools } : null;
};

export { createFieldPasses };
