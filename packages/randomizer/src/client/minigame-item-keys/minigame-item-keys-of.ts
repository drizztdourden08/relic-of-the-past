/* @layer bridge-wasm @kind logic */
import type { LocationKey } from '../../world/location-key';
import { MINIGAME_IDS } from '../../world/minigames/minigame-games.constants';
import { MINIGAME_PLACES } from '../../world/minigames/places';
import type { MinigameSettings } from '../../world/minigames/settings';
import type { MinigameItemKey } from './minigame-item-keys.type';

/** The items the core hands over from a list or for a goal. A game that keeps its own rules has none here. */
const minigameItemKeysOf = ({ lists, archery }: MinigameSettings): ReadonlyMap<LocationKey, MinigameItemKey> => new Map(
  MINIGAME_PLACES
    .filter(({ id }) => (id === 'archery' ? archery : lists[id]) !== undefined)
    .flatMap(({ id, locations }) => locations.map((key, item) => [key, { game: MINIGAME_IDS.indexOf(id), item }] as const)),
);

export { minigameItemKeysOf };
