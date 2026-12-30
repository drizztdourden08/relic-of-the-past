/* @layer renderer-app @kind logic */
import { GROUP_MASTERS, isPicturePartOn, PART_GROUPS } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { partOfKey } from './part-of-key';

const isImprovementIdle = (key: string, settings: GameSettings): boolean => {
  const part = partOfKey(key);
  if (part === null) return false;
  if (part === 'cloudShadows') return !settings.hdWeather && !settings.postProcessingShadows;
  const hasWater = isPicturePartOn(settings, 'waterOpen') || isPicturePartOn(settings, 'waterPools');
  return !settings[GROUP_MASTERS[PART_GROUPS[part]]] || (part === 'waterWake' && !hasWater);
};

export { isImprovementIdle };
