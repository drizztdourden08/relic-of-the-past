/* @layer shared-game @kind logic */
import { entryOf } from '../../../checked-access';
import { MINIGAME_FEE, MINIGAME_IDS } from '../minigame-games.constants';
import { presentPlacesOf } from '../places';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import { pricesOfGame } from '../tables/prices-of-game';
import { ORIGINAL_SETTINGS } from './minigame-world-of.constants';
import { dearestPricesOf } from './dearest-prices-of';
import type { MinigameWorld } from './minigame-world.type';

const minigameWorldOf = (seed: string, settings: MinigameSettings = ORIGINAL_SETTINGS): MinigameWorld => ({
  present: presentPlacesOf(settings),
  prices: Object.fromEntries(MINIGAME_IDS.map((game) => [game, dearestPricesOf(
    pricesOfGame(seed, game, settings)?.prices ?? [{ currency: 'rupees', amount: entryOf(MINIGAME_FEE, game) }],
  )])) as MinigameWorld['prices'],
  opens: settings.opens ?? {},
  ...(settings.maze?.onlyInTime === true ? { mazeFindWaits: true } : {}),
});

export { minigameWorldOf };
