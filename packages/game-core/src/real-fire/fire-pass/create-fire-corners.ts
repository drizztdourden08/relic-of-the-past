/* @layer bridge-wasm @kind logic */
import type { FireCorners } from './create-fire-corners.type';
import { CORNER_LIST, FIRE_FIELDS, FIRE_FLOATS, FLOAT_BYTES } from './fire-pass.constants';

const createFireCorners = (gl: WebGL2RenderingContext, program: WebGLProgram): FireCorners => {
  const list = gl.createBuffer(), corners = gl.createBuffer(), shape = gl.createVertexArray();
  gl.bindVertexArray(shape);
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(CORNER_LIST), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a_corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, list);
  for (const [at, [name, size]] of FIRE_FIELDS.entries()) {
    const field = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(field);
    gl.vertexAttribPointer(field, size, gl.FLOAT, false, FIRE_FLOATS * FLOAT_BYTES, at * 4 * FLOAT_BYTES);
    gl.vertexAttribDivisor(field, 1);
  }
  gl.bindVertexArray(null);
  return { list, corners, shape };
};

export { createFireCorners };
