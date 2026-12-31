/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';

const isLightSettingIdle = (key: string, { postProcessingShadows, lightTime, seasons }: GameSettings): boolean => {
  if (key === 'lightTime') return !postProcessingShadows;
  if (key === 'lightDayMinutes') return seasons !== 'changing' && (!postProcessingShadows || lightTime !== 'moves');
  return key === 'lightHour' && (!postProcessingShadows || lightTime !== 'fixed');
};

export { isLightSettingIdle };
