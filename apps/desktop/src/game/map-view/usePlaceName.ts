/* @layer renderer-lib @kind hook */
import { useLocale } from '@drizztdourden08/brock-react';
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { nameOfPlace } from './name-of-place';
import { screenHere } from './screen-here';
import { specialPlaceHere } from './special-place-here';

const usePlaceName = (): string => {
  const { locale } = useLocale();
  const special = useGameUIStore(({ map }) => specialPlaceHere(map));
  const screen = useGameUIStore(({ map }) => screenHere(map, special));

  return useMemo(() => nameOfPlace(screen, special), [locale, screen, special]);
};

export { usePlaceName };
