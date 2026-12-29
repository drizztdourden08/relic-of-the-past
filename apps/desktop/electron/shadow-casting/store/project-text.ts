/* @layer electron-main @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core';
import { TILE_RUN } from './project-text.constants';

const projectText = (project: ShadowCastingProject): string => `${JSON.stringify(project, null, 2).replace(TILE_RUN, '[$1, $2, $3]')}\n`;

export { projectText };
