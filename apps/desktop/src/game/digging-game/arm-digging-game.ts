/* @layer bridge-wasm @kind logic */
import { clearDiggingGame } from './clear-digging-game';
import { setDiggingGame } from './set-digging-game';
import type { DiggingGameRules } from '@rotp/randomizer';

const armDiggingGame = (rules: DiggingGameRules | undefined): void => {
  if (rules === undefined) clearDiggingGame();
  else setDiggingGame(rules);
};

export { armDiggingGame };
