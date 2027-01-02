/* @layer bridge-wasm @kind logic */
import { createWorkerMaker } from '../../worker-maker';
import { makeSeasonLand } from './make-season-land';
import type { SeasonLandMaker } from './season-land.type';

const askSeasonWorker = (): SeasonLandMaker => createWorkerMaker({
  open: () => new Worker(new URL('./season-worker.ts', import.meta.url), { type: 'module' }),
  make: makeSeasonLand,
});

export { askSeasonWorker };
