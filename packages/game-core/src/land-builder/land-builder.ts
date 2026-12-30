/* @layer bridge-wasm @kind state */
import { askLandWorker } from './ask-land-worker';
import { createLandBuilder } from './create-land-builder';

const landBuilder = createLandBuilder(askLandWorker());

export { landBuilder };
