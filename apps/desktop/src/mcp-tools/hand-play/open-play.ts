/* @layer renderer-app @kind logic */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { openReport } from './open-report';

const openPlay = (core: DevCore): TeleportReport => {
  const report = openReport(core);
  if (report.code !== TELEPORT_CODE.ok) throw new Error(`nothing was done, normal play is needed: ${report.advice}`);
  return report;
};

export { openPlay };
