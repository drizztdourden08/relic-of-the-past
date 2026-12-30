/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, TeleportReport } from '@rotp/game-core';
import { boxStop } from './box-stop';
import { SCENE_WAIT_FRAMES } from './press-watch.constants';
import { HALT_STOPS } from './halt-stops.constants';
import type { PressStop, WatchLook } from './press-watch.type';
import { screenKey } from './screen-key';

const pressWatch = (core: DevCore): (() => WatchLook) => {
  const start = devTeleport.playState(core);
  const key = screenKey(start);
  let known = start.code;

  const stopOf = (report: TeleportReport): PressStop | null => {
    if (report.code === TELEPORT_CODE.linkDead && known === report.code) return null;
    const halt = HALT_STOPS[report.code];
    if (halt) return halt;
    if (screenKey(report) !== key) return 'screen-changed';
    if (report.code === known) return null;
    if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(core);
    if (report.code !== TELEPORT_CODE.ok) return 'not-in-play';
    known = report.code;
    return null;
  };

  return () => {
    const now = devTeleport.playState(core);
    if (now.code !== TELEPORT_CODE.transition) return { stop: stopOf(now), waited: 0 };
    const settled = devTeleport.wait(core, SCENE_WAIT_FRAMES);
    return { stop: stopOf(settled), waited: settled.framesRun };
  };
};

export { pressWatch };
