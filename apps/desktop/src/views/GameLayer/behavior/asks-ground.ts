/* @layer renderer-components @kind logic */
import type { GroundWish, LiveGround } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { wantsHdGround } from './wants-hd-ground';

const asksGround = (live: LiveGround): GroundWish | null => {
  const wish = wantsHdGround();
  if (!wish) live.rest();
  return effectsRest() ? null : wish;
};

export { asksGround };
