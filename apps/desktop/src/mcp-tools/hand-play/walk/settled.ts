/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { TeleportReport } from '@rotp/game-core';
import type { WalkRun } from './walk.type';

const settled = (run: WalkRun): TeleportReport => {
  const report = devTeleport.playState(run.core);
  if (report.code !== TELEPORT_CODE.transition) return report;
  const waited = devTeleport.wait(run.core);
  run.frames += waited.framesRun;
  return waited;
};

export { settled };
