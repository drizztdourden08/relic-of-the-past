/* @layer bridge-wasm @kind logic */
import { VERTEX } from './shaders/vertex.constants';

const compiled = (gl: WebGL2RenderingContext, kind: number, source: string): WebGLShader | null => {
  const shader = gl.createShader(kind);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
};

const compileProgram = (gl: WebGL2RenderingContext, fragment: string): WebGLProgram | null => {
  const [vertex, colour] = [compiled(gl, gl.VERTEX_SHADER, VERTEX), compiled(gl, gl.FRAGMENT_SHADER, fragment)];
  const program = gl.createProgram();
  if (!vertex || !colour) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, colour);
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

export { compileProgram };
