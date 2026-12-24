/* @layer renderer-app @kind constants */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { HaltStop } from './hand-play.type';

const HALT_STOPS: Readonly<Record<number, HaltStop>> = {
  [TELEPORT_CODE.transition]: 'still-loading',
  [TELEPORT_CODE.loadTimedOut]: 'still-loading',
  [TELEPORT_CODE.linkDead]: 'link-dead',
};

export { HALT_STOPS };
