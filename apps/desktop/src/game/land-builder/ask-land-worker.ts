/* @layer renderer-lib @kind logic */
import { makeLand } from '@rotp/game-core/land-builder';
import type { LandMaker } from '@rotp/game-core/land-builder';
import { createWorkerMaker } from '../worker-maker';
import LandWorker from './land-worker?worker';

const askLandWorker = (): LandMaker => createWorkerMaker({ open: () => new LandWorker(), make: makeLand });

export { askLandWorker };
