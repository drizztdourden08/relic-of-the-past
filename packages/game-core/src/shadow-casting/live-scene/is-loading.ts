/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { FIRST_SCROLL_STEP, PAUSE_MODULE, TILES_READY_STEP } from './live-scene.constants';

const isLoading = ({ mainModule, submodule }: CoreLightFrame): boolean =>
  mainModule !== PAUSE_MODULE && submodule >= FIRST_SCROLL_STEP && submodule < TILES_READY_STEP;

export { isLoading };
