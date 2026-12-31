/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame } from '../core-frame';
import { hasDarkLight } from './has-dark-light';
import { DRY_STAGE } from './live-scene.constants';
import { pickMood } from './pick-mood';

const isStormNight = (project: ShadowCastingProject, core: CoreLightFrame): boolean =>
  core.stage < DRY_STAGE || (!core.room && !hasDarkLight(core) && pickMood(project, core, true) !== null);

export { isStormNight };
