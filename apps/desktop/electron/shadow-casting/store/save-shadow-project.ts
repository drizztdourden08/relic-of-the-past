/* @layer electron-main @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core';
import { writeJsonFile } from '@drizztdourden08/brock-electron/main';
import { getDataPath } from './get-data-path';

const saveShadowProject = (project: ShadowCastingProject): Promise<void> => writeJsonFile(getDataPath(), project);

export { saveShadowProject };
