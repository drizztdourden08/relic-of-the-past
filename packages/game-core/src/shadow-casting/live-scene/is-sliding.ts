/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { FIRST_SCROLL_STEP, LAST_SCROLL_STEP, LIT_MODULES } from './live-scene.constants';

const isSliding = ({ mainModule, submodule }: Pick<CoreLightFrame, 'mainModule' | 'submodule'>): boolean =>
  LIT_MODULES.has(mainModule) && submodule >= FIRST_SCROLL_STEP && submodule <= LAST_SCROLL_STEP;

export { isSliding };
