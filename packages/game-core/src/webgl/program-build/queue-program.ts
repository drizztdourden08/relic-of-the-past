/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import type { ProgramPlan } from './program-build.type';

const queueProgram = (plan: ProgramPlan): WebGLProgram => {
  const program = plan.gl.createProgram();
  const record = buildQueue.records.get(plan.gl.canvas), { later } = buildQueue;
  later?.push(program);
  if (record) record.programs += 1;
  buildQueue.unready.add(program);
  buildQueue.waiting.push({ ...plan, program, shaders: [], startedAt: 0, isLater: later !== null });
  return program;
};

export { queueProgram };
