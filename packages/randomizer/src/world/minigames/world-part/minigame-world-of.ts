/* @layer shared-game @kind logic */
import { entryOf } from '../../../checked-access';
import { MINIGAME_FEE, MINIGAME_IDS } from '../minigame-games.constants';
import { presentPlacesOf } from '../places';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import { pricesOfGame } from '../tables/prices-of-game';
import { dearestPricesOf } from './dearest-prices-of';
import type { MinigameWorld } from './minigame-world.type';

const ORIGINAL_SETTINGS: MinigameSettings = { lists: {}, prices: {} };

const minigameWorldOf = (seed: string, settings: MinigameSettings = ORIGINAL_SETTINGS): MinigameWorld => ({
  present: presentPlacesOf(settings),
  prices: Object.fromEntries(MINIGAME_IDS.map((game) => [game, dearestPricesOf(
    pricesOfGame(seed, game, settings)?.prices ?? [{ currency: 'rupees', amount: entryOf(MINIGAME_FEE, game) }],
  )])) as MinigameWorld['prices'],
  opens: settings.opens ?? {},
});

export { minigameWorldOf };
