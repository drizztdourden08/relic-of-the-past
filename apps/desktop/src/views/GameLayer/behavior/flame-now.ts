/* @layer renderer-components @kind logic */
import type { FlameWish } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { GENTLE_SWAY, LESS_MOTION_QUERY, LIGHT_PARTS } from './flame-now.constants';

const flameNow = (): FlameWish => {
  const isGentle = liveSettingsNow()?.dimFlashes === true || window.matchMedia(LESS_MOTION_QUERY).matches;
  const full = isGentle ? GENTLE_SWAY : 1;
  return { amount: LIGHT_PARTS.flameSway ? full : 0, isStill: peekInputManager()?.isPaused() ?? false };
};

export { flameNow };
