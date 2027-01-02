/* @layer bridge-wasm @kind logic */
import type { SeasonLandMaker } from '../../seasons/season-land';
import { createWorkerMaker } from '../../worker-maker';
import { makeSnowLand } from './make-snow-land';
import type { SnowLand } from './snow-land.type';

const askSnowWorker = (): SeasonLandMaker<SnowLand> => createWorkerMaker({
  open: () => new Worker(new URL('./snow-worker.ts', import.meta.url), { type: 'module' }),
  make: makeSnowLand,
});

export { askSnowWorker };
