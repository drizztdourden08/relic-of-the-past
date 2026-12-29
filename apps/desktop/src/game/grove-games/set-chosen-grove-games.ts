/* @layer bridge-wasm @kind logic */
import { groveGamesState } from './grove-games-state';
import { pushGroveGames } from './push-grove-games';

const setChosenGroveGames = (isChosen: boolean): void => {
  groveGamesState.isChosen = isChosen;
  pushGroveGames();
};

export { setChosenGroveGames };
