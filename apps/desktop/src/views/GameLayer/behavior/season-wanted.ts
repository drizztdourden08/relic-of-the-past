/* @layer renderer-components @kind logic */
import type { SeasonSetting } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';

const seasonWanted = (): SeasonSetting => {
  const settings = liveSettingsNow();
  return !settings || settings.vanillaSafe ? 'off' : settings.seasons;
};

export { seasonWanted };
