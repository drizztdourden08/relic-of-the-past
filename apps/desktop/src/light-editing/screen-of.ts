/* @layer renderer-app @kind logic */
import type { ScreenShadowData, ShadowCastingProject } from '@rotp/game-core';

const screenOf = (project: ShadowCastingProject, screenId: number): ScreenShadowData =>
  project.screens[screenId] ?? { screenId, isFinished: false, levels: [], placed: [], ignored: [], lamps: [] };

export { screenOf };
