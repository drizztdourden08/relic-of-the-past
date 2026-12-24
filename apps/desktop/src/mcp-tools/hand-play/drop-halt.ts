/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DropRun } from './collect-drops.type';
import type { EndingStop } from './hand-play.type';
import { playStop } from './play-stop';

const dropHalt = ({ core, live, watch }: DropRun): EndingStop | null => {
  const now = devTeleport.playState(core);
  const report = now.code === TELEPORT_CODE.transition ? devTeleport.wait(core) : now;
  watch.look();
  return playStop(core, live.key, report);
};

export { dropHalt };
