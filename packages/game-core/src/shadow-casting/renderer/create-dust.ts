/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import { DUST_FRAG, DUST_VERT, PASS_LABEL } from '../gl-passes';
import { DUST_COUNT } from './renderer.constants';
import type { Dust } from './renderer.type';

const createDust = (gl: WebGL2RenderingContext): Dust | null => {
  const program = createProgram(gl, DUST_VERT, DUST_FRAG, PASS_LABEL);
  if (!program) return null;
  const seeds = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: DUST_COUNT }, (_, at) => at + 1), gl.STATIC_DRAW);
  return {
    program, seeds,
    place: () => gl.getAttribLocation(program, 'a_seed'),
    at: (name) => gl.getUniformLocation(program, name),
  };
};

export { createDust };
