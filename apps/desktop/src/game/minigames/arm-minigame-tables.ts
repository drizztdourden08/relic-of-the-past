/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { getModule, setMinigames } from '@rotp/game-core';
import type { MinigameArms } from '@rotp/game-core';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';
import { clearMinigameTables } from './clear-minigame-tables';

const armMinigameTables = (arms: MinigameArms | undefined, tag: string): void => {
  if (arms === undefined) {
    clearMinigameTables();
    return;
  }
  const mod = getModule();
  if (!mod) {
    log.error('[Randomizer] armMinigameTables called with no active module');
    return;
  }
  const accepted = setMinigames(mod, arms);
  setSeedTableActive('minigames', accepted);
  const { lists, items, prices } = arms;
  if (accepted) logSeedSecret(`${tag} Minigames armed: ${lists.length} lists, ${items.length} items, ${prices.length} price lists`);
  else log.error(`${tag} Minigames refused: the core did not take the tables`);
};

export { armMinigameTables };
