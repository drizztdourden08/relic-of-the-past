/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import type { BuildJob } from './program-build.type';

const finishBuild = ({ gl, program, shaders, label, startedAt, isLater }: BuildJob): void => {
  const isGood = gl.getProgramParameter(program, gl.LINK_STATUS) === true, isBad = !isGood && !gl.isContextLost(), record = buildQueue.records.get(gl.canvas);
  if (isGood) buildQueue.unready.delete(program);
  if (record) {
    record.failed += isBad && !isLater ? 1 : 0;
    if (isBad) record.faults.push([label, ...shaders.map((shader) => gl.getShaderInfoLog(shader)), gl.getProgramInfoLog(program)].filter(Boolean).join(' '));
    record.slowestMs = Math.max(record.slowestMs, performance.now() - startedAt);
  }
  for (const shader of shaders) {
    gl.detachShader(program, shader);
    gl.deleteShader(shader);
  }
};

export { finishBuild };
