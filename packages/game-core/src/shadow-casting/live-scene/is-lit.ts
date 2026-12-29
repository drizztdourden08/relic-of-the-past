/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { LAST_SCROLL_STEP, LIT_MODULES, PAUSE_MODULE } from './live-scene.constants';

const isLit = (project: ShadowCastingProject, { area, isFresh, mainModule, submodule }: CoreLightFrame): boolean => {
  if (!isFresh || !project.screens[area]?.isFinished) return false;
  return mainModule === PAUSE_MODULE || (LIT_MODULES.has(mainModule) && submodule <= LAST_SCROLL_STEP);
};

export { isLit };
