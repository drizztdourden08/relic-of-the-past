/* @layer renderer-app @kind logic */
import { all } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import type { HidingRegion } from './hide-draft.type';
import { kindOfScreen } from './kind-of-screen';

const hidingRegions = ({ places: { kinds } }: Pick<HideRules, 'places'>): HidingRegion[] => {
  const worlds = new Map(all('screen').filter((screen) => kinds.includes(kindOfScreen(screen))).map(({ locationId, world }) => [locationId, world]));
  return all('location').flatMap((location) => {
    const world = worlds.get(location.id);
    return world === undefined ? [] : [{ location, world }];
  });
};

export { hidingRegions };
