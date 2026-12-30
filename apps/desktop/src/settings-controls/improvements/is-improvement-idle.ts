/* @layer renderer-app @kind logic */
import { GROUP_MASTERS, isPicturePartOn, PART_GROUPS } from '@rotp/features';
import type { GameSettings, PicturePart } from '@rotp/features';
import { ROOM_PARTS } from './improvement-keys.constants';
import { partOfKey } from './part-of-key';

const lacksItsBase = (part: PicturePart, settings: GameSettings): boolean => {
  if (ROOM_PARTS.has(part)) return !isPicturePartOn(settings, 'roomLight');
  return part === 'waterWake' && !isPicturePartOn(settings, 'waterOpen') && !isPicturePartOn(settings, 'waterPools');
};

const isImprovementIdle = (key: string, settings: GameSettings): boolean => {
  const part = partOfKey(key);
  if (part === null) return false;
  if (part === 'cloudShadows') return !settings.hdWeather && !settings.postProcessingShadows;
  return !settings[GROUP_MASTERS[PART_GROUPS[part]]] || lacksItsBase(part, settings);
};

export { isImprovementIdle };
