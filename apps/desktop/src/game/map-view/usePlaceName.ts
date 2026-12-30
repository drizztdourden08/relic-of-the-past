/* @layer renderer-lib @kind hook */
import { useLocale } from '@drizztdourden08/brock-react';
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { placeNameOf } from './place-name-of';
import { specialPlaceHere } from './special-place-here';

const usePlaceName = (): string => {
  const { locale } = useLocale();
  const special = useGameUIStore(({ map }) => specialPlaceHere(map));
  const query = useGameUIStore(useShallow(({ map }) => ({
    isIndoors: map.isIndoors, palaceIndex: map.palaceIndex, roomIndex: map.roomIndex,
    overworldScreenIndex: map.overworldScreenIndex, whichEntrance: map.whichEntrance,
  })));

  return useMemo(() => placeNameOf(query, special), [locale, query, special]);
};

export { usePlaceName };
