/* @layer renderer-components @kind logic */
import type { ScreenId } from '@rotp/game-data';
import { MOST_PLACES } from './shown-places.constants';
import { placeNames } from './place-names';
import { regionNames } from './region-names';

const shownPlaces = (screens: readonly ScreenId[]): string[] => {
  const names = placeNames(screens);
  return names.length > MOST_PLACES ? regionNames(screens) : names;
};

export { shownPlaces };
