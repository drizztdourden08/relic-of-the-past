/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { WAVING_STEPS } from './live-scene.constants';

const isLit = (project: ShadowCastingProject, { area, isFresh, submodule }: CoreLightFrame): boolean =>
  isFresh && project.screens[area]?.isFinished === true && !WAVING_STEPS.has(submodule);

export { isLit };
