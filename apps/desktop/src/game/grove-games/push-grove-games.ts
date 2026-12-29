/* @layer bridge-wasm @kind logic */
import { callIfExported, getModule } from '@rotp/game-core';
import { ALL_GROVE_GAMES } from './grove-games.constants';
import { groveGamesState } from './grove-games-state';

const pushGroveGames = (): void => {
  const mod = getModule();
  if (!mod) return;
  const { isChosen, seedGames } = groveGamesState;
  const games = seedGames ?? (isChosen ? ALL_GROVE_GAMES : 0);
  callIfExported(() => mod.ccall('WasmSetGroveGames', null, ['number'], [games]));
};

export { pushGroveGames };
