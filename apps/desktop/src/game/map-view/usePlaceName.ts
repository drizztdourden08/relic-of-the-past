/* @layer renderer-lib @kind hook */
import { useLocale } from '@drizztdourden08/brock-react';
import { resolveCurrentScreen } from '@rotp/game-data';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { screenName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { useGameUIStore } from '@app/stores/game-ui-store';

const usePlaceName = (): string => {
  const { locale } = useLocale();
  const query = useGameUIStore(useShallow(({ map }) => ({
    isIndoors: map.isIndoors, palaceIndex: map.palaceIndex, roomIndex: map.roomIndex,
    overworldScreenIndex: map.overworldScreenIndex, whichEntrance: map.whichEntrance,
  })));

  return useMemo(() => {
    const screen = resolveCurrentScreen(query);
    return screen ? inGameLanguage(() => screenName(screen)) : '';
  }, [locale, query]);
};

export { usePlaceName };
