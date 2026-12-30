/* @layer renderer-lib @kind logic */
import { makeSeasonLand } from '@rotp/game-core/season-land';
import type { SeasonLandMaker } from '@rotp/game-core/season-land';
import { createWorkerMaker } from '../worker-maker';
import SeasonWorker from './season-worker?worker';

const askSeasonWorker = (): SeasonLandMaker => createWorkerMaker({ open: () => new SeasonWorker(), make: makeSeasonLand });

export { askSeasonWorker };
