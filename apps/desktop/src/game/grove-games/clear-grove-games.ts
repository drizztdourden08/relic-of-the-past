/* @layer bridge-wasm @kind logic */
import { groveGamesState } from './grove-games-state';
import { pushGroveGames } from './push-grove-games';

const clearGroveGames = (): void => {
  groveGamesState.seedGames = null;
  pushGroveGames();
};

export { clearGroveGames };
