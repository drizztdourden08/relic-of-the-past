/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const stopWaiting = (canvas: HTMLCanvasElement): void => {
  buildQueue.waiting = buildQueue.waiting.filter(({ gl }) => gl.canvas !== canvas);
};

export { stopWaiting };
