/* @layer bridge-wasm @kind logic */
import { clearMinigames, getModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const clearMinigameTables = (): void => {
  const mod = getModule();
  if (!mod) return;
  clearMinigames(mod);
  setSeedTableActive('minigames', false);
  log.randomizer('[Randomizer] Minigames: original rules');
};

export { clearMinigameTables };
