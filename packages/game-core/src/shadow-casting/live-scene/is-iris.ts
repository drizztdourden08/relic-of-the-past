/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { DUNGEON_MODULE, GAME_OVER, IRIS_MODULES, LANDING_WIPE_STEP } from './live-scene.constants';

const isIris = ({ mainModule, submodule }: Pick<CoreLightFrame, 'mainModule' | 'submodule'>): boolean =>
  IRIS_MODULES.has(mainModule) || (mainModule === DUNGEON_MODULE && submodule === LANDING_WIPE_STEP) || (mainModule === GAME_OVER.module && submodule === GAME_OVER.circleStep);

export { isIris };
