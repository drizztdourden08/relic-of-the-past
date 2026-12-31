/* @layer bridge-wasm @kind logic */
import { createWorkerMaker } from '../worker-maker';
import type { LandMaker } from './land-builder.type';
import { makeLand } from './make-land';

const askLandWorker = (): LandMaker =>
  createWorkerMaker({ open: () => new Worker(new URL('./land-worker.ts', import.meta.url), { type: 'module' }), make: makeLand });

export { askLandWorker };
