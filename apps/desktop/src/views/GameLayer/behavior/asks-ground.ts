/* @layer renderer-components @kind logic */
import type { GroundParts, LiveGround } from '@rotp/game-core';
import { effectsRest } from '@app/game/picture-swap';
import { wantsHdGround } from './wants-hd-ground';

const asksGround = (live: LiveGround): GroundParts | null => {
  const parts = wantsHdGround();
  if (!parts) live.rest();
  return effectsRest() ? null : parts;
};

export { asksGround };
