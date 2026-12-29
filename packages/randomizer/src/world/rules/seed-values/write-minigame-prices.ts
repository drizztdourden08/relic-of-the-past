/* @layer shared-game @kind logic */
import { entryOf } from '../../../checked-access';
import { MINIGAME_IDS } from '../../minigames/minigame-games.constants';
import { PRICE_SLOTS, minigameWorldOf } from '../../minigames/world-part';
import { seedKey } from '../seeded-price';
import { writePrice } from './write-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeMinigamePrices = (world: World, table: SeedTable): void => {
  const { prices, opens } = world.options.minigames ?? minigameWorldOf('');
  for (const game of MINIGAME_IDS) {
    for (const slot of PRICE_SLOTS) writePrice(table, seedKey.minigamePrice(game, slot), entryOf(prices, game)[slot]);
    if (game === 'grove-ball' || game === 'grove-pots') table.set(seedKey.minigameOpens(game), opens[game] ?? 'start');
  }
};

export { writeMinigamePrices };
