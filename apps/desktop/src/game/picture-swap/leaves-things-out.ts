/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { effectsRest } from './effects-rest';
import { hasHdGround } from './has-hd-ground';

const leavesThingsOut = (): boolean => {
  const settings = liveSettingsNow();
  if (settings === null || settings.vanillaSafe || effectsRest()) return false;
  return settings.postProcessingShadows || hasHdGround(settings) || settings.hdWater || settings.hdWeather;
};

export { leavesThingsOut };
