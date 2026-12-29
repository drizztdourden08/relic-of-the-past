/* @layer shared-game @kind logic */
import { itemAt } from '../../../checked-access';
import type { MinigameId, PriceList } from '../minigame.type';
import { priceListOf } from '../prices/price-list-of';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import { minigameStreamOf } from './minigame-stream-of';
import { SHOWN_ITEMS } from './shown-items.constants';

/** The prices of a game, or undefined for its own fee. A game asks to see one item, the same one every time. */
const pricesOfGame = (seed: string, game: MinigameId, { prices }: MinigameSettings): PriceList | undefined => {
  const setting = prices[game];
  if (setting === undefined) return undefined;
  const rng = minigameStreamOf(seed, game, 'prices');
  return priceListOf(rng, setting, itemAt(SHOWN_ITEMS, rng.int(SHOWN_ITEMS.length)));
};

export { pricesOfGame };
