/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';

const wantsHdGround = (): boolean => {
  const settings = liveSettingsNow();
  return settings?.hdGround === true && !settings.vanillaSafe;
};

export { wantsHdGround };
