/* @layer renderer-lib @kind logic */
import { getRegion } from '@rotp/game-data';
import type { ScreenRecord, SpecialPlace } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';

const nameOfPlace = (screen: ScreenRecord | null, special: SpecialPlace | null): string => {
  const regionId = special?.regionId;
  if (regionId) return inGameLanguage(() => placeName(getRegion(regionId)));
  return screen ? inGameLanguage(() => screenName(screen)) : '';
};

export { nameOfPlace };
