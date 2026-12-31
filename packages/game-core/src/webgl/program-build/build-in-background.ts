/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';

const buildInBackground = (canvas: HTMLCanvasElement): void => {
  buildQueue.records.set(canvas, { programs: 0, failed: 0, slowestMs: 0, faults: [] });
};

export { buildInBackground };
