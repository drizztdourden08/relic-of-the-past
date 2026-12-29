/* @layer shared-game @kind logic */
import type { LocationKey } from '../../location-key';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import { MINIGAME_PLACES } from './minigame-places.constants';
import { presentPlacesOf } from './present-places-of';

/** The item of each changed game that takes the longest to win. */
const lastPlacesOf = (settings: MinigameSettings): readonly LocationKey[] => {
  const present = new Set(presentPlacesOf(settings));
  const { lists, archery } = settings;
  return MINIGAME_PLACES
    .filter(({ id }) => (id === 'archery' ? archery : lists[id]) !== undefined)
    .flatMap(({ locations }) => locations.filter((key) => present.has(key)).slice(-1));
};

export { lastPlacesOf };
