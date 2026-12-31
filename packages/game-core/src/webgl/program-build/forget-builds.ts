/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const forgetBuilds = (canvas: HTMLCanvasElement): void => {
  buildQueue.waiting = buildQueue.waiting.filter(({ gl }) => gl.canvas !== canvas);
  buildQueue.running = buildQueue.running.filter(({ gl }) => gl.canvas !== canvas);
  buildQueue.records.delete(canvas);
};

export { forgetBuilds };
