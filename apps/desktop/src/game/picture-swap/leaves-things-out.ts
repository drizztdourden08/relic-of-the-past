/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { effectsRest } from './effects-rest';

const leavesThingsOut = (): boolean => {
  const settings = liveSettingsNow();
  if (settings === null || settings.vanillaSafe || effectsRest()) return false;
  return settings.postProcessingShadows || settings.hdGround || settings.hdWater || settings.hdWeather;
};

export { leavesThingsOut };
