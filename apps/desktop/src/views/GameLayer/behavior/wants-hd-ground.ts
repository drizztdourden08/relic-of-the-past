/* @layer renderer-components @kind logic */
import type { GroundWish } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { groundWishNow } from '@app/game/picture-parts';
import { hasHdGround } from '@app/game/picture-swap';

const wantsHdGround = (): GroundWish | null => {
  const settings = liveSettingsNow();
  return settings && !settings.vanillaSafe && hasHdGround(settings) ? groundWishNow() : null;
};

export { wantsHdGround };
