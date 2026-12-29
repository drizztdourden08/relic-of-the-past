/* @layer renderer-app @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '@rotp/game-core';
import { screenOf } from './screen-of';

const changeScreen = (
  project: ShadowCastingProject, screenId: number, change: (screen: ScreenShadowData) => ScreenShadowData,
): ShadowCastingProject => ({ ...project, screens: { ...project.screens, [screenId]: change(screenOf(project, screenId)) } });

export { changeScreen };
