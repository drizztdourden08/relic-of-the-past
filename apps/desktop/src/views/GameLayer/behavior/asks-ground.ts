/* @layer renderer-components @kind logic */
import type { LiveGround } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { wantsHdGround } from './wants-hd-ground';

const asksGround = (live: LiveGround): boolean => {
  const isWanted = wantsHdGround();
  if (!isWanted) live.rest();
  return isWanted && !effectsRest();
};

export { asksGround };
