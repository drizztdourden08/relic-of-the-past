/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import { isProgramReady } from './is-program-ready';
import type { LaterBuild } from './program-build.type';

const buildLater = <T>(make: () => T): LaterBuild<T> => {
  const programs: WebGLProgram[] = [], before = buildQueue.later;
  buildQueue.later = programs;
  try {
    return { made: make(), isReady: () => programs.every(isProgramReady) };
  } finally {
    buildQueue.later = before;
  }
};

export { buildLater };
