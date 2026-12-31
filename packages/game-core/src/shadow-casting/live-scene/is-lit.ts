/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';

const isLit = (project: ShadowCastingProject, { area, isFresh }: CoreLightFrame): boolean =>
  isFresh && project.screens[area]?.isFinished === true;

export { isLit };
