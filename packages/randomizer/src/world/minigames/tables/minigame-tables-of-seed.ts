/* @layer shared-game @kind logic */
import { MINIGAME_IDS } from '../minigame-games.constants';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import type { MinigameTables } from './minigame-tables.type';
import { pricesOfGame } from './prices-of-game';
import { resultsOfGame } from './results-of-game';

const minigameTablesOfSeed = (seed: string, settings: MinigameSettings): MinigameTables => ({
  results: MINIGAME_IDS.flatMap((game) => {
    if (game === 'archery') return [];
    const list = resultsOfGame(seed, game, settings);
    const { chests = 0, seconds = 0 } = settings.lists[game] ?? {};
    return list === undefined ? [] : [{ game, list, chests, seconds }];
  }),
  prices: MINIGAME_IDS.flatMap((game) => {
    const list = pricesOfGame(seed, game, settings);
    return list === undefined ? [] : [{ game, list }];
  }),
  ...(settings.archery === undefined ? {} : { archery: settings.archery }),
});

export { minigameTablesOfSeed };
