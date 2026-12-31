/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { GAME_OVER } from './live-scene.constants';

const isRedScreen = ({ mainModule, submodule }: CoreLightFrame): boolean => mainModule === GAME_OVER.module && submodule > GAME_OVER.circleStep;

export { isRedScreen };
