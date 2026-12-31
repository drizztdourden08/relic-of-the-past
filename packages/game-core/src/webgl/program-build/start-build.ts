/* @layer bridge-wasm @kind logic */
import type { BuildJob } from './program-build.type';

const startBuild = (job: BuildJob): BuildJob => {
  const { gl, program, vert, frag } = job;
  const shaders = ([[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const).flatMap(([type, source]) => {
    const shader = gl.createShader(type);
    if (!shader) return [];
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return [shader];
  });
  gl.linkProgram(program);
  return { ...job, shaders, startedAt: performance.now() };
};

export { startBuild };
