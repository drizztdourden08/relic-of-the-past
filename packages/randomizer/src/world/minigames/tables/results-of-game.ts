/* @layer shared-game @kind logic */
import type { ResultList } from '../minigame.type';
import { resultListOf } from '../results/result-list-of';
import type { ListGameId, MinigameSettings } from '../settings/minigame-settings.type';
import { minigameStreamOf } from './minigame-stream-of';

const resultsOfGame = (seed: string, game: ListGameId, { lists }: MinigameSettings): ResultList | undefined => {
  const setting = lists[game];
  return setting === undefined ? undefined : resultListOf(minigameStreamOf(seed, game, 'results'), setting.win, setting.contents);
};

export { resultsOfGame };
