/* @layer bridge-wasm @kind logic */
import { WATER_FRAGMENT, WATER_VERTEX } from './shaders.constants';

const waterProgram = (gl: WebGL2RenderingContext): WebGLProgram | null => {
  const program = gl.createProgram();
  const parts = [[gl.VERTEX_SHADER, WATER_VERTEX], [gl.FRAGMENT_SHADER, WATER_FRAGMENT]] as const;
  for (const [kind, source] of parts) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error('[WorldMapWater] shader:', gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
};

export { waterProgram };
