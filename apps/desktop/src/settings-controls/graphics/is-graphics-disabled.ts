/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import { isLightSettingIdle } from './is-light-setting-idle';

const isGraphicsSettingDisabled = (key: string, settings: GameSettings): boolean => {
  if (key === 'linearFiltering') return settings.pixelPerfect;
  if (key === 'enhancedMode7' || key === 'noSpriteLimits') return settings.vanillaSafe;
  if (key === 'rainShowers') return !settings.hdWeather;
  if (key === 'showerGapMinutes') return !settings.hdWeather || settings.rainShowers === 'off';
  if (key === 'seasonDays') return settings.seasons !== 'changing';
  return isLightSettingIdle(key, settings);
};

export { isGraphicsSettingDisabled };
