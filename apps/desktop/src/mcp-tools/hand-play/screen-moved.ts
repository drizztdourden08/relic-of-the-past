/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { LiveScreen } from './hand-play.type';
import { screenKey } from './screen-key';

const screenMoved = (core: DevCore, live: LiveScreen): boolean => {
  const now = devTeleport.playState(core);
  return now.code === TELEPORT_CODE.transition || screenKey(now) !== live.key;
};

export { screenMoved };
