/* @layer renderer-lib @kind logic */
import type { SeasonLandMaker } from '@rotp/game-core/season-land';
import { makeSnowLand } from '@rotp/game-core/snow-land';
import type { SnowLand } from '@rotp/game-core/snow-land';
import { createWorkerMaker } from '../worker-maker';
import SnowWorker from './snow-worker?worker';

const askSnowWorker = (): SeasonLandMaker<SnowLand> => createWorkerMaker({ open: () => new SnowWorker(), make: makeSnowLand });

export { askSnowWorker };
