/* @layer electron-main @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';
import { EMPTY_SHADOW_PROJECT } from '@rotp/game-core/shadow-casting-types';
import { readJsonFile } from '@drizztdourden08/brock-electron/main';
import { getDataPath } from './get-data-path';

const loadShadowProject = (): Promise<ShadowCastingProject> => readJsonFile<ShadowCastingProject>(getDataPath(), EMPTY_SHADOW_PROJECT);

export { loadShadowProject };
