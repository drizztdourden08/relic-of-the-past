/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { LOADING_STEPS, PAUSE_MODULE } from './live-scene.constants';

const isLoading = ({ mainModule, submodule }: Pick<CoreLightFrame, 'mainModule' | 'submodule'>): boolean =>
  mainModule !== PAUSE_MODULE && LOADING_STEPS.some(([from, to]) => submodule >= from && submodule <= to);

export { isLoading };
