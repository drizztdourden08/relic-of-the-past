/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const hasOpenBuilds = (canvas: HTMLCanvasElement): boolean => [...buildQueue.waiting, ...buildQueue.running].some(({ gl }) => gl.canvas === canvas);

export { hasOpenBuilds };
