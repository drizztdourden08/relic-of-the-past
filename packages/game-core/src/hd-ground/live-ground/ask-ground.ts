/* @layer bridge-wasm @kind logic */
import { createWorkerMaker } from '../../worker-maker';
import type { GroundOrder, GroundSlip } from './live-ground.type';

const askGround = createWorkerMaker<GroundOrder, GroundSlip>({
  open: () => new Worker(new URL('./ground-worker.ts', import.meta.url), { type: 'module' }),
  make: () => null,
});

export { askGround };
