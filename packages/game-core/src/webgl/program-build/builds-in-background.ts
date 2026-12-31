/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const buildsInBackground = (gl: WebGLRenderingContext): boolean => buildQueue.records.has(gl.canvas);

export { buildsInBackground };
