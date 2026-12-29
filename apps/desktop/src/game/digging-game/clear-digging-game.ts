/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setSeedTableActive } from '../item-power';

const clearDiggingGame = (): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearDiggingGame', null, [], []);
  setSeedTableActive('digging-game', false);
  log.randomizer('[Randomizer] Digging Game: original rules');
};

export { clearDiggingGame };
