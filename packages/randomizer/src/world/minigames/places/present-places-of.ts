/* @layer shared-game @kind logic */
import type { LocationKey } from '../../location-key';
import type { MinigameId } from '../minigame.type';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import { MINIGAME_PLACES, ORIGINAL_PRIZES } from './minigame-places.constants';

const originalCount = (locations: readonly LocationKey[]): number =>
  ORIGINAL_PRIZES.filter((prize) => locations.includes(prize)).length;

const itemCountOf = (game: MinigameId, locations: readonly LocationKey[], { lists, archery }: MinigameSettings): number => {
  if (game === 'archery') return archery?.goals.length ?? 0;
  return lists[game]?.win.items ?? originalCount(locations);
};

/** The places for items the settings leave in the world. */
const presentPlacesOf = (settings: MinigameSettings): readonly LocationKey[] =>
  MINIGAME_PLACES.flatMap(({ id, locations }) => locations.slice(0, itemCountOf(id, locations, settings)));

export { presentPlacesOf };
