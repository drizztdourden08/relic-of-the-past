/* @layer renderer-hud @kind logic */
import { getLocation, getRegion } from '@rotp/game-data';
import type { ScreenRecord, SpecialPlace } from '@rotp/game-data';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import type { BannerEntry } from '../LocationNotification.type';

const screenWords = (screen: ScreenRecord, special: SpecialPlace | null): Pick<BannerEntry, 'title' | 'subtitle'> => {
  const regionId = special?.regionId;
  return inGameLanguage(() => (regionId
    ? { title: placeName(getRegion(regionId)) }
    : { title: placeName(getLocation(screen.locationId)), subtitle: screenName(screen) }));
};

export { screenWords };
