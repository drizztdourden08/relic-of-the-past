/* @layer renderer-app @kind logic */
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { openReport } from './open-report';
import { sceneText } from './scene-text';

const openPlay = (core: DevCore): TeleportReport => {
  const report = openReport(core);
  const scene = sceneText(core, report);
  if (scene) throw new Error(`nothing was done, normal play is needed: ${scene}`);
  return report;
};

export { openPlay };
