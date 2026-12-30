/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { CLASS_FRAG, DISTANCE_FRAG, FIELD_FRAG, JOIN_FRAG, SPREAD_FRAG } from '../water-shaders';
import type { FieldPasses } from './water-field.type';

const createFieldPasses = (gl: WebGL2RenderingContext, quad: WebGLBuffer): FieldPasses | null => {
  const classes = createPass(gl, quad, CLASS_FRAG);
  const join = createPass(gl, quad, JOIN_FRAG);
  const distance = createPass(gl, quad, DISTANCE_FRAG);
  const spread = createPass(gl, quad, SPREAD_FRAG);
  const field = createPass(gl, quad, FIELD_FRAG);
  return classes && join && distance && spread && field ? { classes, join, distance, spread, field } : null;
};

export { createFieldPasses };
