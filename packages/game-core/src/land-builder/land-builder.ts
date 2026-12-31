/* @layer bridge-wasm @kind logic */
import { askLandWorker } from './ask-land-worker';
import { createLandBuilder } from './create-land-builder';
import { helperCount } from './helper-count';

const landBuilder = createLandBuilder(askLandWorker(), Array.from({ length: helperCount() }, askLandWorker));

export { landBuilder };
