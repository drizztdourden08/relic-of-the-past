/* @layer bridge-wasm @kind logic */
import type { BuildJob, BuildRecord } from './program-build.type';

const buildQueue = {
  records: new WeakMap<object, BuildRecord>(),
  unready: new WeakSet<WebGLProgram>(),
  waiting: [] as BuildJob[],
  running: [] as BuildJob[],
  later: null as WebGLProgram[] | null,
};

export { buildQueue };
