/* @layer electron-main @kind logic */
import { writeFile } from 'node:fs/promises';
import type { ShadowCastingProject } from '@rotp/game-core';
import { getDataPath } from './get-data-path';
import { projectText } from './project-text';

const saveShadowProject = (project: ShadowCastingProject): Promise<void> => writeFile(getDataPath(), projectText(project), 'utf8');

export { saveShadowProject };
