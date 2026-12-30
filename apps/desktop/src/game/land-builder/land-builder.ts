/* @layer renderer-lib @kind state */
import { createLandBuilder } from '@rotp/game-core/land-builder';
import { askLandWorker } from './ask-land-worker';

const landBuilder = createLandBuilder(askLandWorker());

export { landBuilder };
