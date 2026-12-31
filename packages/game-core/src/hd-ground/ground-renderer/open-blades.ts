/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { BRASS_FRAG, HEDGEHOG_FRAG, TRAP_SPARK_FRAG } from '../ground-shaders';
import type { BladePasses } from './ground-renderer.type';

const openBlades = (gl: WebGL2RenderingContext, quad: WebGLBuffer): BladePasses | null => {
  const brass = createPass(gl, quad, BRASS_FRAG), hedgehog = createPass(gl, quad, HEDGEHOG_FRAG), sparks = createPass(gl, quad, TRAP_SPARK_FRAG);
  return brass && hedgehog && sparks ? { brass, hedgehog, sparks } : null;
};

export { openBlades };
