/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const wantsHdWater = (): boolean => {
  const settings = liveSettingsNow();
  return settings?.hdWater === true && !settings.vanillaSafe;
};

export { wantsHdWater };
