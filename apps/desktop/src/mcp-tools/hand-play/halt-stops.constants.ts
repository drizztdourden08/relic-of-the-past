/* @layer renderer-app @kind constants */
import { TELEPORT_CODE } from '@rotp/game-core';
import type { CrossStop } from './go-through.type';

const HALT_STOPS: Readonly<Record<number, CrossStop>> = {
  [TELEPORT_CODE.transition]: 'still-loading',
  [TELEPORT_CODE.loadTimedOut]: 'still-loading',
  [TELEPORT_CODE.linkDead]: 'link-dead',
};

export { HALT_STOPS };
