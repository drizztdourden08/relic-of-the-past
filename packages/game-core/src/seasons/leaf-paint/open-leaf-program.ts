/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import { leafFrag } from './leaf-frag';
import { BODY_PARTS } from './leaf-paint.constants';
import type { LeafProgram, LeafUniform } from './leaf-paint.type';
import { LEAF_VERT } from './leaf-vert';

const openLeafProgram = (gl: WebGL2RenderingContext): LeafProgram | null => {
  const program = createProgram(gl, LEAF_VERT, leafFrag(), 'Leaves');
  if (!program) return null;
  const vertices = gl.createVertexArray(), buffers = [gl.createBuffer(), gl.createBuffer()] as const, places = new Map<LeafUniform, WebGLUniformLocation | null>();
  gl.bindVertexArray(vertices);
  buffers.forEach((buffer, index) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, BODY_PARTS, gl.FLOAT, false, 0, 0);
  });
  gl.bindVertexArray(null);
  return {
    gl, program, vertices, buffers,
    at: (name) => {
      const place = places.get(name) ?? gl.getUniformLocation(program, name);
      places.set(name, place);
      return place;
    },
  };
};

export { openLeafProgram };
