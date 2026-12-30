/* @layer bridge-wasm @kind logic */
import { QUAD_STRIP } from '../../shadow-casting/gl-passes';

const screenQuad = (gl: WebGL2RenderingContext): WebGLBuffer => {
  const quad = gl.createBuffer(), corners = Float32Array.from(QUAD_STRIP);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
  return quad;
};

export { screenQuad };
