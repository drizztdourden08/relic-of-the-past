/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const isProgramReady = (program: WebGLProgram): boolean => !buildQueue.unready.has(program);

export { isProgramReady };
