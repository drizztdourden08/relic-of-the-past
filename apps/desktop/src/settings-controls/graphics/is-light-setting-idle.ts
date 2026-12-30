/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';

const isLightSettingIdle = (key: string, { postProcessingShadows, lightTime }: GameSettings): boolean => {
  if (key === 'lightTime') return !postProcessingShadows;
  if (key === 'lightDayMinutes') return !postProcessingShadows || lightTime !== 'moves';
  return key === 'lightHour' && (!postProcessingShadows || lightTime !== 'fixed');
};

export { isLightSettingIdle };
