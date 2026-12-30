/* @layer renderer-components @kind logic */
import type { ClockSetting } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { STORY_CLOCK } from './useShadowCastingLoop.constants';

const clockNow = (): ClockSetting => {
  const settings = liveSettingsNow();
  return settings ? { mode: settings.lightTime, hour: settings.lightHour, dayMinutes: settings.lightDayMinutes } : STORY_CLOCK;
};

export { clockNow };
