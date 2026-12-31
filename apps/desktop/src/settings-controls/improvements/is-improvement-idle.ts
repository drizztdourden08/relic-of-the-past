/* @layer renderer-app @kind logic */
import { isPictureGroupOn, isPicturePartOn, PART_GROUPS } from '@rotp/features';
import type { GameSettings, PicturePart } from '@rotp/features';
import { ROOM_PARTS } from './improvement-keys.constants';
import { partOfKey } from './part-of-key';

const lacksItsBase = (part: PicturePart, settings: GameSettings): boolean => {
  if (ROOM_PARTS.has(part)) return !isPicturePartOn(settings, 'roomLight');
  return part === 'waterWake' && !isPicturePartOn(settings, 'waterOpen') && !isPicturePartOn(settings, 'waterPools');
};

const blows = ({ seasons, hdGround, hdWater, hdWeather, postProcessingShadows }: GameSettings): boolean =>
  seasons !== 'off' || hdGround || hdWater || hdWeather || postProcessingShadows;

const isImprovementIdle = (key: string, settings: GameSettings): boolean => {
  const part = partOfKey(key);
  if (part === null) return false;
  if (part === 'cloudShadows') return !settings.hdWeather && !settings.postProcessingShadows;
  if (part === 'wind') return !blows(settings);
  return !isPictureGroupOn(settings, PART_GROUPS[part]) || lacksItsBase(part, settings);
};

export { isImprovementIdle };
