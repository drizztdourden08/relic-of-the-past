/* @layer renderer-app @kind logic */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { boxStop } from './box-stop';
import type { EndingStop } from './hand-play.type';
import { screenKey } from './screen-key';

const playStop = (core: DevCore, key: string, report: TeleportReport): EndingStop | null => {
  if (screenKey(report) !== key) return 'screen-changed';
  if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(core);
  return report.code === TELEPORT_CODE.ok ? null : 'not-in-play';
};

export { playStop };
