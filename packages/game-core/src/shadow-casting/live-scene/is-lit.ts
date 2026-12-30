/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { LIT_MODULES, LIT_STEPS, PAUSE_MODULE } from './live-scene.constants';

const isLit = (project: ShadowCastingProject, { area, isFresh, mainModule, submodule }: CoreLightFrame): boolean => {
  if (!isFresh || !project.screens[area]?.isFinished) return false;
  return mainModule === PAUSE_MODULE || (LIT_MODULES.has(mainModule) && LIT_STEPS.has(submodule));
};

export { isLit };
