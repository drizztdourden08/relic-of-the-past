/* @layer shared-game @kind constants */
import { minigameSlotKey } from '../../location-key';
import type { LocationKey } from '../../location-key';
import { MOST_GOALS } from '../minigame-games.constants';
import type { MinigameId } from '../minigame.type';
import type { MinigamePlace, MinigamePlaces } from './minigame-places.type';

const MOST_ITEMS = 10;

const numbered = (game: MinigameId, from: number, to: number): readonly LocationKey[] =>
  Array.from({ length: to - from + 1 }, (_unused, step) => minigameSlotKey(game, from + step));

/** The prizes the original game has. The rest of the places come with the settings. */
const ORIGINAL_PRIZES = ['check-270', 'check-079'] as const;
const [CHEST_PRIZE, DIGGING_PRIZE] = ORIGINAL_PRIZES;

const MINIGAME_PLACES: readonly MinigamePlaces[] = [
  { id: 'chest', label: 'Chest Game', region: 'region-150', record: CHEST_PRIZE, locations: [CHEST_PRIZE, ...numbered('chest', 2, MOST_ITEMS)] },
  { id: 'kakariko', label: 'Kakariko Chest Game', region: 'region-111', record: 'screen-219', locations: numbered('kakariko', 1, MOST_ITEMS) },
  { id: 'lost-woods', label: 'Lost Woods Chest Game', region: 'region-116', record: 'screen-215', locations: numbered('lost-woods', 1, MOST_ITEMS) },
  { id: 'digging', label: 'Digging Game', region: 'region-037', record: DIGGING_PRIZE, locations: [DIGGING_PRIZE, ...numbered('digging', 2, MOST_ITEMS)] },
  { id: 'archery', label: 'Archery Game', region: 'region-137', record: 'screen-469', locations: numbered('archery', 1, MOST_GOALS) },
  { id: 'grove-ball', label: 'Grove Ball Game', region: 'region-002', record: 'screen-056', locations: numbered('grove-ball', 1, MOST_ITEMS) },
  { id: 'grove-pots', label: 'Grove Pot Game', region: 'region-037', record: 'screen-274', locations: numbered('grove-pots', 1, MOST_ITEMS) },
];

const MINIGAME_PLACE_BY_LOCATION: ReadonlyMap<string, MinigamePlace> = new Map(
  MINIGAME_PLACES.flatMap((game) => game.locations.map((location, at) => [location, { game, number: at + 1 }] as const)),
);

export { MINIGAME_PLACE_BY_LOCATION, MINIGAME_PLACES, ORIGINAL_PRIZES };
