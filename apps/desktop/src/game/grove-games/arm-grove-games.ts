/* @layer bridge-wasm @kind logic */
import type { GroveGames } from '@rotp/randomizer';
import { groveGamesState } from './grove-games-state';
import { GROVE_GAME } from './grove-games.constants';
import { pushGroveGames } from './push-grove-games';
import { setGroveRules } from './set-grove-rules';

const armGroveGames = (games: GroveGames | undefined): void => {
  setGroveRules(games);
  groveGamesState.seedGames = (games?.ball ? GROVE_GAME.ball : 0) + (games?.pots ? GROVE_GAME.pots : 0);
  pushGroveGames();
};

export { armGroveGames };
