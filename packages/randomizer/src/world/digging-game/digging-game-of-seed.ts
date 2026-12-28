/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { DIGGING_GAME_KEY, FIRST_DIG_RANGE, PRIZE_ODDS_RANGE } from './digging-game.constants';
import { diggingGameStreamOf } from './digging-game-stream-of';
import type { RandomizerOptionsSnapshot } from '../options.type';
import type { DiggingGameRules } from './digging-game.type';

const diggingGameOfSeed = (seed: string, values: RandomizerOptionsSnapshot['values']): DiggingGameRules | undefined => {
  if (values[DIGGING_GAME_KEY] !== true) return undefined;
  const rng = createRng(diggingGameStreamOf(seed));
  const firstDig = FIRST_DIG_RANGE.min + rng.int(FIRST_DIG_RANGE.max - FIRST_DIG_RANGE.min + 1);
  const odds = PRIZE_ODDS_RANGE.min + rng.int(PRIZE_ODDS_RANGE.max - PRIZE_ODDS_RANGE.min + 1);
  return { firstDig, odds };
};

export { diggingGameOfSeed };
