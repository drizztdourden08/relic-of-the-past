/* @layer renderer-app @kind logic */
import { all } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import { allowedScreens } from './allowed-screens';
import type { HidingRegion } from './hide-draft.type';

const hidingRegions = ({ places: { kinds } }: Pick<HideRules, 'places'>): HidingRegion[] => {
  const worlds = new Map(allowedScreens({ places: { kinds, regions: null } }, all('screen')).map(({ locationId, world }) => [locationId, world]));
  return all('location').flatMap((location) => {
    const world = worlds.get(location.id);
    return world === undefined ? [] : [{ location, world }];
  });
};

export { hidingRegions };
