/* @layer renderer-lib @kind hook */
import { useLocale } from '@drizztdourden08/brock-react';
import { getRegion, resolveCurrentScreen, specialPlaceOf } from '@rotp/game-data';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { placeName, screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { useGameUIStore } from '@app/stores/game-ui-store';

const usePlaceName = (): string => {
  const { locale } = useLocale();
  const special = useGameUIStore(({ map }) => (map.isIndoors ? null : specialPlaceOf(map.overworldScreenIndex, map.linkX)));
  const query = useGameUIStore(useShallow(({ map }) => ({
    isIndoors: map.isIndoors, palaceIndex: map.palaceIndex, roomIndex: map.roomIndex,
    overworldScreenIndex: special?.screens[0] ?? map.overworldScreenIndex, whichEntrance: map.whichEntrance,
  })));

  return useMemo(() => {
    const regionId = special?.regionId;
    if (regionId) return inGameLanguage(() => placeName(getRegion(regionId)));
    const screen = resolveCurrentScreen(query);
    return screen ? inGameLanguage(() => screenName(screen)) : '';
  }, [locale, query, special]);
};

export { usePlaceName };
