/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';

const openReport = (core: DevCore): TeleportReport => {
  const report = devTeleport.playState(core);
  if (report.code === TELEPORT_CODE.gateClosed || report.code === TELEPORT_CODE.noGame) throw new Error(report.advice);
  return report;
};

export { openReport };
