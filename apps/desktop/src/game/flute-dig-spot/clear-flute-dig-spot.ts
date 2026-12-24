/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { getModule } from '@rotp/game-core';
import { setFluteDigSpotActive } from '../item-power';

const clearFluteDigSpot = (): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearFluteDigSpot', null, [], []);
  setFluteDigSpotActive(false);
  log.randomizer('[Randomizer] Flute dig spot: original tile');
};

export { clearFluteDigSpot };
