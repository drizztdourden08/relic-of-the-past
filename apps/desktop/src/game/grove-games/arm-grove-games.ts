/* @layer bridge-wasm @kind logic */
import { groveGamesState } from './grove-games-state';
import { pushGroveGames } from './push-grove-games';

const armGroveGames = (): void => {
  groveGamesState.seedGames = 0;
  pushGroveGames();
};

export { armGroveGames };
