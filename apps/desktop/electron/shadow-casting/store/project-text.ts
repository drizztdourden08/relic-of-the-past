/* @layer electron-main @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core';

const TILE_RUN = /\[\s+(-?\d+),\s+(-?\d+),\s+(-?\d+)\s+\]/g;

const projectText = (project: ShadowCastingProject): string => `${JSON.stringify(project, null, 2).replace(TILE_RUN, '[$1, $2, $3]')}\n`;

export { projectText };
