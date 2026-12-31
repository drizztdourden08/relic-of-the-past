/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { GAME_OVER, NO_AREA, SEEN_MODULES } from './live-scene.constants';

const isSeen = ({ area, mainModule, submodule }: CoreLightFrame): boolean =>
  area !== NO_AREA && (SEEN_MODULES.has(mainModule) || (mainModule === GAME_OVER.module && submodule <= GAME_OVER.circleStep));

export { isSeen };
