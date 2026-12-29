/* @layer bridge-wasm @kind logic */
import { groveGamesState } from './grove-games-state';
import { pushGroveGames } from './push-grove-games';
import { setGroveRules } from './set-grove-rules';

const clearGroveGames = (): void => {
  setGroveRules(undefined);
  groveGamesState.seedGames = null;
  pushGroveGames();
};

export { clearGroveGames };
