/* @layer renderer-components @kind logic */
import { isPicturePartOn } from '@rotp/features';
import type { GameSettings } from '@rotp/features';

const isLightSettingIdle = (key: string, settings: GameSettings): boolean => {
  const { postProcessingShadows, lightTime, seasons } = settings;
  if (key === 'flameStyle') return !isPicturePartOn(settings, 'realFire');
  if (key === 'lightTime') return !postProcessingShadows;
  if (key === 'lightDayMinutes') return seasons !== 'changing' && (!postProcessingShadows || lightTime !== 'moves');
  return key === 'lightHour' && (!postProcessingShadows || lightTime !== 'fixed');
};

export { isLightSettingIdle };
