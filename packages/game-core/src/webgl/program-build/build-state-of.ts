/* @layer bridge-wasm @kind logic */
import { buildQueue } from './build-queue';
import type { BuildState } from './program-build.type';

const buildStateOf = (canvas: HTMLCanvasElement): BuildState => {
  const isOpen = [...buildQueue.waiting, ...buildQueue.running].some(({ gl, isLater }) => !isLater && gl.canvas === canvas);
  if (isOpen) return 'building';
  return (buildQueue.records.get(canvas)?.failed ?? 0) > 0 ? 'failed' : 'ready';
};

export { buildStateOf };
